"use client";

import { useState } from "react";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { PageHeading } from "@/components/ui/PageHeading";

import { ReservationManagementPanel } from "./components/ReservationManagementPanel";
import { ReservationsStats } from "./components/ReservationsStats";
import { ReservationsTable } from "./components/ReservationTable";

import { useReservationTable } from "./hooks/useReservationTable";
import { useReservations } from "./hooks/useReservations";
import type { Reservation } from "./types";

const EMPTY_RESERVATIONS: Reservation[] = [];

export function ReservationsPage() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const {
    data: reservationsData,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useReservations();

  const reservations = reservationsData ?? EMPTY_RESERVATIONS;

  const selectedReservation = reservations.find(
    (item) => item.databaseId === selectedId,
  );

  const {
    search,
    status,
    page,
    pageSize,
    sort,
    totalReservations,
    totalPages,
    paginated,
    handleSearchChange,
    handleStatusChange,
    handleSort,
    handlePageChange,
    handlePageSizeChange,
  } = useReservationTable({ reservations });

  function handleManage(reservationId: number) {
    setSelectedId((current) =>
      current === reservationId ? null : reservationId,
    );
  }

  return (
    <div>
      <PageHeading
        title="Reservation management"
        description="Review guest bookings, party sizes and table assignments."
      />

      {isLoading && (
        <div
          className="flex min-h-48 items-center justify-center rounded-xl border"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <LoadingSpinner size="lg" label="Loading reservations..." />
        </div>
      )}

      {isError && (
        <div
          role="alert"
          className="rounded-xl border p-5"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <p
            className="mb-2 text-sm font-semibold"
            style={{ color: "var(--red)" }}
          >
            Unable to load reservations
          </p>

          <p
            className="mb-4 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            {error instanceof Error
              ? error.message
              : "Something went wrong while loading reservations."}
          </p>

          <button
            type="button"
            onClick={() => void refetch()}
            className="rounded-lg px-3 py-2 text-xs font-semibold"
            style={{
              background: "var(--accent)",
              color: "white",
            }}
          >
            Try again
          </button>
        </div>
      )}

      {!isLoading && !isError && (
        <>
          <ReservationsStats reservations={reservations} />

          <ReservationsTable
            reservations={paginated}
            totalReservations={totalReservations}
            search={search}
            onSearchChange={handleSearchChange}
            status={status}
            onStatusChange={handleStatusChange}
            sortKey={sort?.key}
            sortDirection={sort?.direction}
            onSort={handleSort}
            onManage={handleManage}
            page={page}
            pageSize={pageSize}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
            isFetching={isFetching}
            onRefresh={() => void refetch()}
          />

          {selectedReservation && (
            <ReservationManagementPanel
              key={selectedReservation.databaseId}
              reservation={selectedReservation}
              onClose={() => setSelectedId(null)}
            />
          )}
        </>
      )}
    </div>
  );
}
