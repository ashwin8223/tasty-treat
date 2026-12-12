import type { QueryData } from "@supabase/supabase-js";
import { createClient } from "@/data/supabase-client";

import type {
  Reservation,
  ReservationStatus,
  UpdatableReservationStatus,
} from "../types";

const statusMap: Record<string, ReservationStatus> = {
  pending: "Pending",
  confirmed: "Confirmed",
  rejected: "Rejected",
  cancelled: "Cancelled",
  completed: "Completed",
};

const databaseStatusMap: Record<UpdatableReservationStatus, string> = {
  Pending: "pending",
  Confirmed: "confirmed",
  Rejected: "rejected",
  Cancelled: "cancelled",
  Completed: "completed",
};

function getReservationsQuery() {
  const supabase = createClient();

  return supabase
    .from("reservations")
    .select(
      `
      id,
      reservationNumber,
      customerId,
      reservationDate,
      startTime,
      endTime,
      guestCount,
      location,
      status,
      occassion,
      reservationType,
      customers!reservations_customerId_fkey (
        fullName
      ),
      reservationTables!reservationTables_reservationId_fkey (
        tables!reservationTables_tableId_fkey (
          id,
          tableNumber
        )
      )
    `,
    )
    .order("reservationDate", { ascending: false })
    .order("startTime", { ascending: true });
}

type ReservationRow = QueryData<
  ReturnType<typeof getReservationsQuery>
>[number];

export async function getReservations(): Promise<Reservation[]> {
  const { data, error } = await getReservationsQuery();

  if (error) {
    console.error("Failed to fetch reservations:", error);
    throw new Error(error.message);
  }

  return (data ?? []).map((row: ReservationRow) => {
    const assignments = row.reservationTables ?? [];

    const assignedTables = assignments
      .map((assignment) => assignment.tables)
      .filter((table) => table !== null);

    const tableNumbers = assignedTables
      .map((table) => table.tableNumber)
      .filter((number): number is number => number !== null);

    return {
      id: row.reservationNumber ?? `RES-${row.id}`,
      databaseId: row.id,
      customerId: row.customerId,
      guest: row.customers?.fullName ?? "Unknown guest",
      date: row.reservationDate ?? "",
      startTime: row.startTime ?? "",
      endTime: row.endTime ?? "",
      party: row.guestCount,
      table: tableNumbers.length
        ? tableNumbers
            .map((number) => `T-${String(number).padStart(2, "0")}`)
            .join(", ")
        : "Unassigned",
      tableIds: assignedTables.map((table) => table.id),
      location: row.location ?? "",
      occasion: row.occassion ?? "",
      reservationType: row.reservationType ?? "",
      status: statusMap[row.status?.toLowerCase() ?? ""] ?? "Unknown",
    };
  });
}

export async function updateReservationStatus({
  reservationId,
  status,
}: {
  reservationId: number;
  status: UpdatableReservationStatus;
}): Promise<void> {
  const supabase = createClient();

  const { error } = await supabase
    .from("reservations")
    .update({
      status: databaseStatusMap[status],
    })
    .eq("id", reservationId);

  if (error) {
    console.error("Failed to update reservation status:", error);
    throw new Error(error.message);
  }
}
