import { RefreshCw, Settings2 } from "lucide-react";

import { DataTable } from "@/components/ui/DataTable";
import { EmptyRow } from "@/components/ui/EmptyRow";
import { Panel } from "@/components/ui/Panel";
import { SearchInput } from "@/components/ui/SearchInput";
import { Select } from "@/components/ui/Select";
import { TableCell } from "@/components/ui/TableCell";

import { ReservationsPagination } from "./ReservationsPagination";
import { ReservationStatusBadge } from "./ReservationStatusBadge";

import { reservationStatusOptions } from "../utils/reservationUtils";

import type { ReservationStatusFilter } from "../utils/reservationUtils";
import type { Reservation } from "../types";

type SortKey = "id" | "guest" | "date" | "party" | "table" | "status";

type ReservationsTableProps = {
  reservations: Reservation[];
  totalReservations: number;
  search: string;
  onSearchChange: (value: string) => void;
  status: ReservationStatusFilter;
  onStatusChange: (value: ReservationStatusFilter) => void;
  sortKey?: SortKey;
  sortDirection?: "asc" | "desc";
  onSort: (key: string) => void;
  onManage: (reservationId: number) => void;
  page: number;
  pageSize: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  isFetching: boolean;
  onRefresh: () => void;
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

export function ReservationsTable({
  reservations,
  totalReservations,
  search,
  onSearchChange,
  status,
  onStatusChange,
  sortKey,
  sortDirection,
  onSort,
  onManage,
  page,
  pageSize,
  totalPages,
  onPageChange,
  onPageSizeChange,
  isFetching,
  onRefresh,
}: ReservationsTableProps) {
  return (
    <Panel
      title="Bookings"
      description={`${totalReservations} matching reservations`}
      toolbar={
        <div className="flex w-full min-w-0 flex-col gap-2 sm:w-auto sm:flex-row">
          <div className="flex min-w-0 items-center gap-2">
            <SearchInput
              value={search}
              onChange={onSearchChange}
              placeholder="Search guest or booking ID..."
            />

            <button
              type="button"
              onClick={onRefresh}
              disabled={isFetching}
              title="Refresh reservations"
              aria-label="Refresh reservations"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border disabled:opacity-50"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-secondary)",
              }}
            >
              <RefreshCw
                size={15}
                className={isFetching ? "animate-spin" : ""}
              />
            </button>
          </div>

          <Select
            value={status}
            options={statusSelectOptions}
            onChange={onStatusChange}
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
        sortKey={sortKey}
        sortDirection={sortDirection}
        onSort={onSort}
      >
        {reservations.length ? (
          reservations.map((item) => (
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
                  onClick={() => onManage(item.databaseId)}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[10px] font-semibold transition hover:bg-black/5"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--text-primary)",
                  }}
                >
                  <Settings2 size={13} />
                  Manage
                </button>
              </TableCell>
            </tr>
          ))
        ) : (
          <EmptyRow colSpan={7} message="No reservations match your filters." />
        )}
      </DataTable>

      {totalReservations > 0 && (
        <ReservationsPagination
          page={page}
          pageSize={pageSize}
          totalReservations={totalReservations}
          totalPages={totalPages}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      )}
    </Panel>
  );
}
