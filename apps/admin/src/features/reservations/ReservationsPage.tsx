"use client";

import { useState } from "react";

import { PageHeading } from "@/components/ui/PageHeading";

import { ReservationManagementPanel } from "./components/ReservationManagementPanel";
import { ReservationsStats } from "./components/ReservationsStats";
import { ReservationsTable } from "./components/ReservationTable";

import { useReservationTable } from "./useReservationTable";
import { useReservations } from "./useReservations";

import type { Reservation } from "./types";

const EMPTY_RESERVATIONS: Reservation[] = [];

export function ReservationsPage() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const {
    data: reservationsData,
    isLoading,
    isError,
    error,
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

      <ReservationsStats
        reservations={reservations}
        isLoading={isLoading}
        isError={isError}
      />

      <ReservationsTable
        reservations={paginated}
        totalReservations={totalReservations}
        isLoading={isLoading}
        isError={isError}
        errorMessage={error?.message}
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
      />

      {selectedReservation && (
        <ReservationManagementPanel
          key={selectedReservation.databaseId}
          reservation={selectedReservation}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
}
