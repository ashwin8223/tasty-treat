"use client";

import { Select } from "@/components/ui/Select";

import { useUpdateReservationStatus } from "../hooks/useUpdateReservationStatus";

import type { Reservation, UpdatableReservationStatus } from "../types";

type ReservationStatusSectionProps = {
  reservation: Reservation;
  role: string | null;
  isRoleLoading: boolean;
  isRoleError: boolean;
};

const reservationStatuses = [
  "Pending",
  "Confirmed",
  "Rejected",
  "Cancelled",
  "Completed",
] as const satisfies readonly UpdatableReservationStatus[];

function isUpdatableReservationStatus(
  status: string,
): status is UpdatableReservationStatus {
  return reservationStatuses.some(
    (reservationStatus) => reservationStatus === status,
  );
}

export function ReservationStatusSection({
  reservation,
  role,
  isRoleLoading,
  isRoleError,
}: ReservationStatusSectionProps) {
  const updateStatus = useUpdateReservationStatus();
  const isAdmin = role === "admin";

  const statusOptions = [
    ...(reservation.status === "Unknown"
      ? [{ value: "Unknown", label: "Unknown" }]
      : []),
    ...reservationStatuses.map((status) => ({
      value: status,
      label: status,
    })),
  ];

  function handleStatusChange(status: string) {
    if (
      !isAdmin ||
      isRoleLoading ||
      isRoleError ||
      updateStatus.isPending ||
      status === reservation.status ||
      !isUpdatableReservationStatus(status)
    ) {
      return;
    }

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
        <Select
          value={reservation.status}
          options={statusOptions}
          disabled={
            !isAdmin || isRoleLoading || isRoleError || updateStatus.isPending
          }
          onChange={handleStatusChange}
          ariaLabel="Reservation status"
          className="h-10 w-full flex-1 text-xs"
        />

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

      {!isAdmin && role !== "demo_admin" && !isRoleLoading && !isRoleError && (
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
