import { ChevronLeft, ChevronRight } from "lucide-react";

import { Select } from "@/components/ui/Select";

import { pageSizeOptions } from "../utils/reservationUtils";

type ReservationsPaginationProps = {
  page: number;
  pageSize: number;
  totalReservations: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

const pageSizeSelectOptions = pageSizeOptions.map((size) => ({
  value: String(size),
  label: String(size),
}));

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

  function handlePageSizeChange(value: string) {
    const size = Number(value);

    if (pageSizeOptions.includes(size)) {
      onPageSizeChange(size);
    }
  }

  return (
    <div
      className="flex flex-col gap-3 border-t px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
          Rows per page
        </span>

        <Select
          value={String(pageSize)}
          options={pageSizeSelectOptions}
          onChange={handlePageSizeChange}
          ariaLabel="Reservations per page"
          className="h-8 w-16 text-[10px]"
        />

        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
          Showing {startItem}–{endItem} of {totalReservations}
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 sm:justify-end">
        <span
          className="text-[10px]"
          style={{ color: "var(--text-muted)" }}
          aria-live="polite"
        >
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
