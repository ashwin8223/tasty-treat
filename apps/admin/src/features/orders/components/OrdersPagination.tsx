import { ChevronLeft, ChevronRight } from "lucide-react";

import { Select } from "@/components/ui/Select";

import type { SelectOption } from "@/components/ui/Select";

import { pageSizeOptions } from "../utils/orderUtils";

type OrdersPaginationProps = {
  page: number;
  pageSize: number;
  totalOrders: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

const PAGE_SIZE_SELECT_OPTIONS: SelectOption[] = pageSizeOptions.map(
  (size) => ({
    value: String(size),
    label: String(size),
  }),
);

export function OrdersPagination({
  page,
  pageSize,
  totalOrders,
  totalPages,
  onPageChange,
  onPageSizeChange,
}: OrdersPaginationProps) {
  const startItem = totalOrders === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalOrders);

  function handlePageSizeChange(value: string) {
    const size = Number(value);

    if (pageSizeOptions.some((option) => option === size)) {
      onPageSizeChange(size);
    }
  }

  return (
    <div
      className="flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>
          Rows per page
        </span>

        <Select
          value={String(pageSize)}
          onChange={handlePageSizeChange}
          options={PAGE_SIZE_SELECT_OPTIONS}
          ariaLabel="Orders per page"
          className="w-16"
        />

        <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
          Showing {startItem}–{endItem} of {totalOrders}
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 sm:justify-end">
        <span
          className="text-xs tabular-nums"
          style={{ color: "var(--text-secondary)" }}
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
