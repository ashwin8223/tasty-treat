import type { QueryData } from "@supabase/supabase-js";

import { createClient } from "@/data/supabase-client";

import { getTables, type TableRecord } from "../../tables/api/apiTables";

type GetAvailableTablesInput = {
  date: string;
  startTime: string;
  endTime: string;
  guestCount: number;
  excludeReservationId?: number;
};

function getReservationAllocationsQuery(date: string) {
  const supabase = createClient();

  return supabase
    .from("reservationTables")
    .select(
      `
        tableId,
        reservations!reservationTables_reservationId_fkey!inner (
          id,
          startTime,
          endTime
        )
      `,
    )
    .eq("reservations.reservationDate", date)
    .in("reservations.status", ["pending", "confirmed"]);
}

type ReservationAllocationRow = QueryData<
  ReturnType<typeof getReservationAllocationsQuery>
>[number];

function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);

  if (
    !Number.isInteger(hours) ||
    !Number.isInteger(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    throw new Error(`Invalid time value: ${time}`);
  }

  return hours * 60 + minutes;
}

function hasTimeOverlap(
  requestedStart: number,
  requestedEnd: number,
  existingStart: number,
  existingEnd: number,
): boolean {
  return requestedStart < existingEnd && requestedEnd > existingStart;
}

export async function getAvailableTables({
  date,
  startTime,
  endTime,
  guestCount,
  excludeReservationId,
}: GetAvailableTablesInput): Promise<TableRecord[]> {
  if (!date) {
    throw new Error("Reservation date is required.");
  }

  if (!Number.isInteger(guestCount) || guestCount < 1) {
    throw new Error("Guest count must be at least 1.");
  }

  const requestedStart = timeToMinutes(startTime);
  const requestedEnd = timeToMinutes(endTime);

  if (requestedStart >= requestedEnd) {
    throw new Error("Reservation end time must be after start time.");
  }

  const [tables, allocationResult] = await Promise.all([
    getTables(),
    getReservationAllocationsQuery(date),
  ]);

  if (allocationResult.error) {
    throw new Error(allocationResult.error.message);
  }

  const allocations: ReservationAllocationRow[] = allocationResult.data ?? [];

  const unavailableTableIds = new Set(
    allocations.flatMap(({ tableId, reservations }) => {
      if (
        tableId === null ||
        !reservations ||
        reservations.id === excludeReservationId
      ) {
        return [];
      }

      if (reservations.startTime === null || reservations.endTime === null) {
        return [tableId];
      }

      const existingStart = timeToMinutes(reservations.startTime);
      const existingEnd = timeToMinutes(reservations.endTime);

      return hasTimeOverlap(
        requestedStart,
        requestedEnd,
        existingStart,
        existingEnd,
      )
        ? [tableId]
        : [];
    }),
  );

  return tables.filter(
    (table) =>
      table.isAvailable === true &&
      table.capacity !== null &&
      !unavailableTableIds.has(table.id),
  );
}
