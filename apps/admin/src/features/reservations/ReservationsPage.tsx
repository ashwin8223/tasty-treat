"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Clock3, Settings2, Users } from "lucide-react";

import { DataTable } from "@/components/ui/DataTable";
import { EmptyRow } from "@/components/ui/EmptyRow";
import { PageHeading } from "@/components/ui/PageHeading";
import { Panel } from "@/components/ui/Panel";
import { SearchInput } from "@/components/ui/SearchInput";
import { Select } from "@/components/ui/Select";
import { TableCell } from "@/components/ui/TableCell";

import { ReservationManagementPanel } from "./components/ReservationManagementPanel";
import { ReservationStatusBadge } from "./components/ReservationStatusBadge";
import { ReservationsPagination } from "./components/ReservationsPagination";

import { pageSizeOptions, reservationStatusOptions } from "./reservationUtils";
import { useReservations } from "./useReservations";

import type { ReservationStatusFilter } from "./reservationUtils";

type SortKey = "id" | "guest" | "date" | "party" | "table" | "status";
type SortConfig = { key: SortKey; direction: "asc" | "desc" };

const statusPriority: Record<string, number> = {
  Pending: 1,
  Confirmed: 2,
  Completed: 3,
  Rejected: 4,
  Cancelled: 5,
};

const statusSelectOptions = reservationStatusOptions.map((status) => ({
  value: status,
  label: status,
}));

function formatDate(date: string) {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function formatTime(time: string) {
  if (!time) return "—";

  const [hours, minutes] = time.split(":");
  const date = new Date();

  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getToday() {
  const date = new Date();

  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function ReservationsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ReservationStatusFilter>("All");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(pageSizeOptions[0]);
  const [sort, setSort] = useState<SortConfig | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const {
    data: reservationsData,
    isLoading,
    isError,
    error,
  } = useReservations();

  const reservations = useMemo(
    () => reservationsData ?? [],
    [reservationsData],
  );

  const selectedReservation = reservations.find(
    (item) => item.databaseId === selectedId,
  );

  const filtered = useMemo(
    () =>
      reservations.filter(
        (item) =>
          `${item.guest} ${item.id}`
            .toLowerCase()
            .includes(search.trim().toLowerCase()) &&
          (status === "All" || item.status === status),
      ),
    [reservations, search, status],
  );

  const sorted = useMemo(() => {
    if (!sort) return filtered;

    return [...filtered].sort((a, b) => {
      let result = 0;

      switch (sort.key) {
        case "id":
        case "guest":
        case "table":
          result = String(a[sort.key] ?? "").localeCompare(
            String(b[sort.key] ?? ""),
            undefined,
            { numeric: true, sensitivity: "base" },
          );
          break;

        case "status":
          result =
            (statusPriority[a.status] ?? 99) - (statusPriority[b.status] ?? 99);
          break;

        case "date":
          result = `${a.date} ${a.startTime}`.localeCompare(
            `${b.date} ${b.startTime}`,
          );
          break;

        case "party":
          result = (a.party ?? 0) - (b.party ?? 0);
          break;
      }

      return sort.direction === "asc" ? result : -result;
    });
  }, [filtered, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginated = sorted.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const todayReservations = reservations.filter(
    (item) => item.date === getToday(),
  );

  const guestsExpected = todayReservations.reduce(
    (total, item) => total + (item.party ?? 0),
    0,
  );

  const awaitingConfirmation = reservations.filter(
    (item) => item.status === "Pending",
  ).length;

  function handleSort(key: string) {
    const sortKey = key as SortKey;

    setSort((current) => ({
      key: sortKey,
      direction:
        current?.key === sortKey && current.direction === "asc"
          ? "desc"
          : "asc",
    }));

    setPage(1);
  }

  function handleStatusChange(value: ReservationStatusFilter) {
    setStatus(value);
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
            value: todayReservations.length,
            icon: CalendarDays,
          },
          { label: "Guests expected", value: guestsExpected, icon: Users },
          {
            label: "Awaiting confirmation",
            value: awaitingConfirmation,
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

            <p className="mb-0 mt-3 text-2xl font-extrabold">
              {isLoading ? "—" : value}
            </p>
          </div>
        ))}
      </div>

      <Panel
        title="Bookings"
        description={
          isLoading
            ? "Loading reservations..."
            : `${sorted.length} matching reservations`
        }
        toolbar={
          <div className="flex flex-col gap-2 sm:flex-row">
            <SearchInput
              value={search}
              onChange={(value) => {
                setSearch(value);
                setPage(1);
              }}
              placeholder="Search guest or booking ID..."
            />

            <Select
              value={status}
              options={statusSelectOptions}
              onChange={handleStatusChange}
              ariaLabel="Filter reservations"
              className="w-full sm:w-40"
            />
          </div>
        }
      >
        <DataTable
          headings={[
            { label: "Booking", sortKey: "id" },
            { label: "Guest", sortKey: "guest" },
            { label: "Date & time", sortKey: "date" },
            { label: "Party", sortKey: "party" },
            { label: "Table", sortKey: "table" },
            { label: "Status", sortKey: "status" },
            "Actions",
          ]}
          sortKey={sort?.key}
          sortDirection={sort?.direction}
          onSort={handleSort}
        >
          {isLoading ? (
            <EmptyRow colSpan={7} message="Loading reservations..." />
          ) : isError ? (
            <EmptyRow
              colSpan={7}
              message={error?.message ?? "Failed to load reservations."}
            />
          ) : paginated.length ? (
            paginated.map((item) => (
              <tr key={item.databaseId}>
                <TableCell strong>{item.id}</TableCell>
                <TableCell>{item.guest}</TableCell>
                <TableCell>
                  <div>{formatDate(item.date)}</div>

                  <div
                    className="mt-1 text-[10px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {formatTime(item.startTime)}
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
                      setSelectedId(
                        selectedId === item.databaseId ? null : item.databaseId,
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[10px] font-semibold transition hover:bg-black/5"
                    style={{
                      borderColor: "var(--border)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <Settings2 size={13} />
                    {selectedId === item.databaseId ? "Close" : "Manage"}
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

        {!isLoading && !isError && sorted.length > 0 && (
          <ReservationsPagination
            page={currentPage}
            pageSize={pageSize}
            totalReservations={sorted.length}
            totalPages={totalPages}
            onPageChange={setPage}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setPage(1);
            }}
          />
        )}
      </Panel>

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
