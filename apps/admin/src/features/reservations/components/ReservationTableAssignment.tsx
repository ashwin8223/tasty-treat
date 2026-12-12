"use client";

import { useMemo, useState } from "react";
import { Save } from "lucide-react";

import { useTables } from "@/features/tables/hooks/useTables";
import { useAvailableTables } from "../hooks/useAvailableTables";
import { useUpdateReservationTables } from "../hooks/useUpdateReservationTables";

import type { Reservation } from "../types";

type ReservationTableAssignmentProps = {
  reservation: Reservation;
  isReadOnly: boolean;
  role: string | null;
};

export function ReservationTableAssignment(
  props: ReservationTableAssignmentProps,
) {
  const assignmentKey = `${props.reservation.databaseId}:${[
    ...props.reservation.tableIds,
  ]
    .sort((a, b) => a - b)
    .join(",")}`;

  return <ReservationTableAssignmentContent key={assignmentKey} {...props} />;
}

function ReservationTableAssignmentContent({
  reservation,
  isReadOnly,
  role,
}: ReservationTableAssignmentProps) {
  const [selectedTableIds, setSelectedTableIds] = useState<number[]>([
    ...reservation.tableIds,
  ]);

  const {
    data: allTables = [],
    isLoading: isTablesLoading,
    isError: isTablesError,
    error: tablesError,
  } = useTables();

  const {
    data: availableTables = [],
    isLoading: isAvailabilityLoading,
    isError: isAvailabilityError,
    error: availabilityError,
  } = useAvailableTables({
    date: reservation.date,
    startTime: reservation.startTime,
    endTime: reservation.endTime,
    guestCount: reservation.party ?? 0,
    excludeReservationId: reservation.databaseId,
  });

  const updateTables = useUpdateReservationTables();

  const availableTableIds = useMemo(
    () => new Set(availableTables.map((table) => table.id)),
    [availableTables],
  );

  const selectableTables = useMemo(
    () =>
      allTables.filter(
        (table) =>
          selectedTableIds.includes(table.id) ||
          availableTableIds.has(table.id),
      ),
    [allTables, selectedTableIds, availableTableIds],
  );

  const selectedCapacity = useMemo(
    () =>
      allTables
        .filter((table) => selectedTableIds.includes(table.id))
        .reduce((total, table) => total + (table.capacity ?? 0), 0),
    [allTables, selectedTableIds],
  );

  const guestCount = reservation.party ?? 0;
  const hasValidGuestCount = Number.isInteger(guestCount) && guestCount > 0;

  const hasChanges =
    selectedTableIds.length !== reservation.tableIds.length ||
    selectedTableIds.some((id) => !reservation.tableIds.includes(id));

  const canSave =
    !isReadOnly &&
    !isTablesLoading &&
    !isTablesError &&
    !isAvailabilityLoading &&
    !isAvailabilityError &&
    !updateTables.isPending &&
    hasValidGuestCount &&
    hasChanges &&
    selectedTableIds.length > 0 &&
    selectedCapacity >= guestCount;

  function toggleTable(tableId: number) {
    setSelectedTableIds((current) =>
      current.includes(tableId)
        ? current.filter((id) => id !== tableId)
        : [...current, tableId],
    );
  }

  function handleSave() {
    if (!canSave) return;

    updateTables.mutate({
      reservationId: reservation.databaseId,
      currentTableIds: reservation.tableIds,
      selectedTableIds,
    });
  }

  return (
    <section className="border-t p-5" style={{ borderColor: "var(--border)" }}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold">Table assignments</h3>

          <p
            className="mt-1 text-[10px]"
            style={{ color: "var(--text-secondary)" }}
          >
            Select tables with sufficient combined capacity.
          </p>
        </div>

        <span
          className="rounded-lg px-3 py-2 text-[10px] font-semibold"
          style={{
            background: "var(--surface-secondary)",
            color: "var(--text-secondary)",
          }}
        >
          Capacity: {selectedCapacity} / {guestCount}
        </span>
      </div>

      {isTablesLoading || isAvailabilityLoading ? (
        <p
          className="py-8 text-center text-xs"
          style={{ color: "var(--text-secondary)" }}
        >
          Checking table availability...
        </p>
      ) : isTablesError ? (
        <p className="py-5 text-center text-xs text-red-500">
          {tablesError?.message ?? "Unable to load tables."}
        </p>
      ) : isAvailabilityError ? (
        <p className="py-5 text-center text-xs text-red-500">
          {availabilityError?.message ?? "Unable to check table availability."}
        </p>
      ) : !hasValidGuestCount ? (
        <p className="py-5 text-center text-xs text-amber-600">
          A valid guest count is required to manage table assignments.
        </p>
      ) : selectableTables.length === 0 ? (
        <p
          className="py-8 text-center text-xs"
          style={{ color: "var(--text-secondary)" }}
        >
          No available tables for this reservation.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {selectableTables.map((table) => {
            const isSelected = selectedTableIds.includes(table.id);
            const isAvailable = availableTableIds.has(table.id);

            return (
              <label
                key={table.id}
                className="flex cursor-pointer items-center gap-3 rounded-lg border p-3"
                style={{
                  borderColor: isSelected ? "var(--accent)" : "var(--border)",
                  background: isSelected
                    ? "var(--surface-secondary)"
                    : "transparent",
                  opacity: isReadOnly ? 0.7 : 1,
                }}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  disabled={isReadOnly || (!isAvailable && !isSelected)}
                  onChange={() => toggleTable(table.id)}
                  className="accent-current"
                />

                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold">
                    Table {table.tableNumber ?? table.id}
                  </span>

                  <span
                    className="mt-1 block text-[10px]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Capacity: {table.capacity ?? "Unknown"}
                    {table.location ? ` · ${table.location}` : ""}
                  </span>
                </span>

                {isSelected ? (
                  <span className="text-[10px] font-semibold text-emerald-600">
                    Selected
                  </span>
                ) : (
                  <span
                    className="text-[10px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Available
                  </span>
                )}
              </label>
            );
          })}
        </div>
      )}

      {isReadOnly && (
        <p
          className="mt-4 rounded-lg p-3 text-xs"
          style={{
            background: "var(--surface-secondary)",
            color: "var(--text-secondary)",
          }}
        >
          {role === "demo_admin"
            ? "DEMO MODE – READ ONLY. Table assignments cannot be modified."
            : reservation.status === "Cancelled" ||
                reservation.status === "Rejected" ||
                reservation.status === "Completed"
              ? "Table assignments cannot be changed for this reservation status."
              : "You do not have permission to modify table assignments."}
        </p>
      )}

      {!isReadOnly && !isTablesError && !isAvailabilityError && (
        <div className="mt-5">
          {hasValidGuestCount &&
            selectedTableIds.length > 0 &&
            selectedCapacity < guestCount && (
              <p className="mb-3 text-xs text-amber-600">
                Selected tables need a combined capacity of at least{" "}
                {guestCount} guests.
              </p>
            )}

          <p
            className="mb-3 text-[10px]"
            style={{ color: "var(--text-secondary)" }}
          >
            {selectedTableIds.length} table(s) selected
          </p>

          <button
            type="button"
            disabled={!canSave}
            onClick={handleSave}
            className="flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            style={{ background: "var(--accent)" }}
          >
            <Save size={14} />
            {updateTables.isPending ? "Saving..." : "Save assignments"}
          </button>
        </div>
      )}
    </section>
  );
}
