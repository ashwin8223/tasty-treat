"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Users, Clock3, Settings2 } from "lucide-react";
import { DataTable } from "../../components/ui/DataTable";
import { EmptyRow } from "../../components/ui/EmptyRow";
import { PageHeading } from "../../components/ui/PageHeading";
import { Panel } from "../../components/ui/Panel";
import { SearchInput } from "../../components/ui/SearchInput";
import { TableCell } from "../../components/ui/TableCell";
import { ReservationStatusBadge } from "./components/ReservationStatusBadge";
import {
  pageSizeOptions,
  reservationStatusOptions,
  type ReservationStatusFilter,
} from "./reservationUtils";
import { useReservations } from "./useReservations";
import { ReservationsPagination } from "./components/ReservationsPagination";
import { ReservationManagementPanel } from "./components/ReservationManagementPanel";

function formatReservationDate(date: string) {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function formatReservationTime(time: string) {
  if (!time) return "—";

  const [hours, minutes] = time.split(":");
  const date = new Date();
  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getLocalDateKey() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function ReservationsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ReservationStatusFilter>("All");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(pageSizeOptions[0]);
  const [selectedReservationId, setSelectedReservationId] = useState<
    number | null
  >(null);

  const {
    data: reservations = [],
    isLoading,
    isError,
    error,
  } = useReservations();

  const selectedReservation = reservations.find(
    (item) => item.databaseId === selectedReservationId,
  );

  const filtered = useMemo(
    () =>
      reservations.filter(
        (item) =>
          `${item.guest} ${item.id}`
            .toLowerCase()
            .includes(search.toLowerCase()) &&
          (status === "All" || item.status === status),
      ),
    [reservations, search, status],
  );

  const totalReservations = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalReservations / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginatedReservations = useMemo(
    () => filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [filtered, currentPage, pageSize],
  );

  const today = getLocalDateKey();

  const todaysReservations = reservations.filter((item) => item.date === today);

  const guestsExpected = todaysReservations.reduce(
    (total, item) => total + (item.party ?? 0),
    0,
  );

  const awaitingConfirmation = reservations.filter(
    (item) => item.status === "Pending",
  ).length;

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleStatusChange(value: string) {
    setStatus(value as ReservationStatusFilter);
    setPage(1);
  }

  function handlePageSizeChange(size: number) {
    setPageSize(size);
    setPage(1);
  }

  return (
    <div>
      <PageHeading
        title="Reservation management"
        description="Review guest bookings, party sizes and table assignments."
      />

      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          {
            label: "Today's reservations",
            value: isLoading ? "—" : String(todaysReservations.length),
            icon: CalendarDays,
          },
          {
            label: "Guests expected",
            value: isLoading ? "—" : String(guestsExpected),
            icon: Users,
          },
          {
            label: "Awaiting confirmation",
            value: isLoading ? "—" : String(awaitingConfirmation),
            icon: Clock3,
          },
        ].map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-xl border p-4 shadow-(--shadow)"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-center justify-between">
              <span
                className="text-[11px] font-semibold"
                style={{ color: "var(--text-secondary)" }}
              >
                {label}
              </span>
              <Icon size={18} style={{ color: "var(--accent)" }} />
            </div>
            <p className="mb-0 mt-3 text-2xl font-extrabold">{value}</p>
          </div>
        ))}
      </div>

      <Panel
        title="Bookings"
        description={
          isLoading
            ? "Loading reservations..."
            : `${totalReservations} matching reservations`
        }
        toolbar={
          <div className="flex flex-col gap-2 sm:flex-row">
            <SearchInput
              value={search}
              onChange={handleSearchChange}
              placeholder="Search guest or booking ID..."
            />

            <select
              aria-label="Filter reservations"
              className="h-10 rounded-lg border px-3 text-xs"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
              value={status}
              onChange={(event) => handleStatusChange(event.target.value)}
            >
              {reservationStatusOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        }
      >
        <DataTable
          headings={[
            "Booking",
            "Guest",
            "Date & time",
            "Party",
            "Table",
            "Status",
            "Actions",
          ]}
        >
          {isLoading ? (
            <EmptyRow colSpan={7} message="Loading reservations..." />
          ) : isError ? (
            <EmptyRow
              colSpan={7}
              message={error?.message ?? "Failed to load reservations."}
            />
          ) : paginatedReservations.length ? (
            paginatedReservations.map((item) => (
              <tr key={item.databaseId}>
                <TableCell strong>{item.id}</TableCell>

                <TableCell>{item.guest}</TableCell>

                <TableCell>
                  <div>{formatReservationDate(item.date)}</div>
                  <div
                    className="mt-1 text-[10px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {formatReservationTime(item.startTime)}
                  </div>
                </TableCell>

                <TableCell>{item.party ?? "—"} guests</TableCell>

                <TableCell>{item.table}</TableCell>

                <TableCell>
                  <ReservationStatusBadge status={item.status} />
                </TableCell>

                <TableCell>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedReservationId(
                        selectedReservationId === item.databaseId
                          ? null
                          : item.databaseId,
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[10px] font-semibold transition hover:bg-black/5"
                    style={{
                      borderColor: "var(--border)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <Settings2 size={13} />
                    {selectedReservationId === item.databaseId
                      ? "Close"
                      : "Manage"}
                  </button>
                </TableCell>
              </tr>
            ))
          ) : (
            <EmptyRow
              colSpan={7}
              message="No reservations match your filters."
            />
          )}
        </DataTable>

        {!isLoading && !isError && totalReservations > 0 && (
          <ReservationsPagination
            page={currentPage}
            pageSize={pageSize}
            totalReservations={totalReservations}
            totalPages={totalPages}
            onPageChange={setPage}
            onPageSizeChange={handlePageSizeChange}
          />
        )}
      </Panel>

      {selectedReservation && (
        <ReservationManagementPanel
          key={selectedReservation.databaseId}
          reservation={selectedReservation}
          onClose={() => setSelectedReservationId(null)}
        />
      )}
    </div>
  );
}
