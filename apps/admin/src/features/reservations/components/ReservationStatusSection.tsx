"use client";

import { useUpdateReservationStatus } from "../useUpdateReservationStatus";
import type { Reservation, UpdatableReservationStatus } from "../types";

interface ReservationStatusSectionProps {
  reservation: Reservation;
  role: string | null;
  isRoleLoading: boolean;
  isRoleError: boolean;
}

const reservationStatuses: UpdatableReservationStatus[] = [
  "Pending",
  "Confirmed",
  "Rejected",
  "Cancelled",
  "Completed",
];

export function ReservationStatusSection({
  reservation,
  role,
  isRoleLoading,
  isRoleError,
}: ReservationStatusSectionProps) {
  const updateStatus = useUpdateReservationStatus();
  const isAdmin = role === "admin";

  function handleStatusChange(status: UpdatableReservationStatus) {
    if (!isAdmin || status === reservation.status) return;

    updateStatus.mutate({
      reservationId: reservation.databaseId,
      status,
    });
  }

  return (
    <section className="border-t p-5" style={{ borderColor: "var(--border)" }}>
      <h3 className="mb-1 text-sm font-bold">Reservation status</h3>

      <p
        className="mb-4 text-[10px]"
        style={{ color: "var(--text-secondary)" }}
      >
        Update the current booking status.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <select
          aria-label="Reservation status"
          value={reservation.status}
          disabled={
            !isAdmin || isRoleLoading || isRoleError || updateStatus.isPending
          }
          onChange={(event) =>
            handleStatusChange(event.target.value as UpdatableReservationStatus)
          }
          className="h-10 flex-1 rounded-lg border px-3 text-xs disabled:cursor-not-allowed disabled:opacity-60"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-primary)",
          }}
        >
          {reservation.status === "Unknown" && (
            <option value="Unknown" disabled>
              Unknown
            </option>
          )}

          {reservationStatuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        {updateStatus.isPending && (
          <span
            className="text-[10px]"
            style={{ color: "var(--text-secondary)" }}
          >
            Updating status...
          </span>
        )}
      </div>

      {role === "demo_admin" && (
        <p
          className="mt-3 rounded-lg p-3 text-xs"
          style={{
            background: "var(--surface-secondary)",
            color: "var(--text-secondary)",
          }}
        >
          DEMO MODE – READ ONLY. Reservation status cannot be changed.
        </p>
      )}

      {!isAdmin && role !== "demo_admin" && !isRoleLoading && (
        <p className="mt-3 text-xs text-red-500">
          You do not have permission to change reservation status.
        </p>
      )}

      {isRoleError && (
        <p className="mt-3 text-xs text-red-500">
          Unable to verify your permissions.
        </p>
      )}
    </section>
  );
}
