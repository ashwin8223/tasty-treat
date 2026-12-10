"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Select, type SelectOption } from "@/components/ui/Select";

type CustomersPaginationProps = {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

const PAGE_SIZE_OPTIONS: SelectOption<string>[] = [
  { value: "10", label: "10" },
  { value: "25", label: "25" },
  { value: "50", label: "50" },
];

export function CustomersPagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: CustomersPaginationProps) {
  const start = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);

  function handlePageSizeChange(value: string) {
    const size = Number(value);

    if (size === 10 || size === 25 || size === 50) {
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
          options={PAGE_SIZE_OPTIONS}
          onChange={handlePageSizeChange}
          ariaLabel="Customers per page"
          className="w-16"
        />

        <span
          className="text-[10px] tabular-nums"
          style={{ color: "var(--text-muted)" }}
        >
          Showing {start}–{end} of {totalItems}
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 sm:justify-end">
        <span
          className="text-[10px] tabular-nums"
          style={{ color: "var(--text-muted)" }}
          aria-live="polite"
        >
          Page {currentPage} of {totalPages}
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage <= 1}
            aria-label="Previous page"
            className="flex h-8 w-8 items-center justify-center rounded-lg border disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
            }}
          >
            <ChevronLeft size={15} />
          </button>

          <button
            type="button"
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage >= totalPages}
            aria-label="Next page"
            className="flex h-8 w-8 items-center justify-center rounded-lg border disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
            }}
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
