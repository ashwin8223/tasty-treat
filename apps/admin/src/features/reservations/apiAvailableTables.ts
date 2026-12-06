import { createClient } from "../../data/supabase-client";
import { getTables, type TableRecord } from "../tables/apiTables";

const supabase = createClient();

interface GetAvailableTablesInput {
  date: string;
  startTime: string;
  endTime: string;
  guestCount: number;
  excludeReservationId?: number;
}

interface ReservationAllocationRow {
  tableId: number;
  reservations: {
    id: number;
    startTime: string;
    endTime: string;
  } | null;
}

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
  if (!date) throw new Error("Reservation date is required.");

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
    supabase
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
      .in("reservations.status", ["pending", "confirmed"]),
  ]);

  if (allocationResult.error) {
    throw new Error(allocationResult.error.message);
  }

  const allocations = (allocationResult.data ??
    []) as unknown as ReservationAllocationRow[];

  const unavailableTableIds = new Set(
    allocations
      .filter(({ reservations }) => {
        if (!reservations || reservations.id === excludeReservationId) {
          return false;
        }

        return hasTimeOverlap(
          requestedStart,
          requestedEnd,
          timeToMinutes(reservations.startTime),
          timeToMinutes(reservations.endTime),
        );
      })
      .map(({ tableId }) => tableId),
  );

  return tables.filter(
    (table) =>
      table.isAvailable === true &&
      table.capacity !== null &&
      !unavailableTableIds.has(table.id),
  );
}
