import { ChevronLeft, ChevronRight } from "lucide-react";
import { pageSizeOptions } from "../reservationUtils";

interface ReservationsPaginationProps {
  page: number;
  pageSize: number;
  totalReservations: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export function ReservationsPagination({
  page,
  pageSize,
  totalReservations,
  totalPages,
  onPageChange,
  onPageSizeChange,
}: ReservationsPaginationProps) {
  const startItem = totalReservations === 0 ? 0 : (page - 1) * pageSize + 1;

  const endItem = Math.min(page * pageSize, totalReservations);

  return (
    <div
      className="flex flex-col gap-3 border-t px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
          Rows per page
        </span>

        <select
          className="h-8 rounded-lg border px-2 text-[10px] outline-none"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-primary)",
          }}
          value={pageSize}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
          aria-label="Reservations per page"
        >
          {pageSizeOptions.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>

        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
          Showing {startItem}–{endItem} of {totalReservations}
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 sm:justify-end">
        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
          Page {page} of {totalPages}
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onPageChange(Math.max(1, page - 1))}
            disabled={page <= 1}
            className="flex h-8 w-8 items-center justify-center rounded-lg border disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text-primary)",
            }}
            aria-label="Previous page"
          >
            <ChevronLeft size={15} />
          </button>

          <button
            type="button"
            onClick={() => onPageChange(Math.min(totalPages, page + 1))}
            disabled={page >= totalPages}
            className="flex h-8 w-8 items-center justify-center rounded-lg border disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text-primary)",
            }}
            aria-label="Next page"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
