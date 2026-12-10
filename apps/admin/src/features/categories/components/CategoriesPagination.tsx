"use client";

import type { SelectOption } from "@/components/ui/Select";

import { Select } from "@/components/ui/Select";

const PAGE_SIZE_OPTIONS: SelectOption[] = [
  { value: "10", label: "10" },
  { value: "25", label: "25" },
  { value: "50", label: "50" },
];

type CategoriesPaginationProps = {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
};

export function CategoriesPagination({
  page,
  pageSize,
  totalItems,
  totalPages,
  onPageChange,
  onPageSizeChange,
}: CategoriesPaginationProps) {
  if (totalItems === 0) return null;

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);

  return (
    <div
      className="flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="flex items-center gap-2 text-[11px]">
        <span style={{ color: "var(--text-muted)" }}>Rows per page</span>

        <Select
          value={String(pageSize)}
          options={PAGE_SIZE_OPTIONS}
          onChange={(value) => onPageSizeChange(Number(value))}
          ariaLabel="Categories per page"
          className="w-16"
        />

        <span style={{ color: "var(--text-muted)" }}>
          {start}–{end} of {totalItems}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="rounded-md border px-3 py-1.5 text-[11px] transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          style={{
            borderColor: "var(--border)",
            color: "var(--text)",
          }}
        >
          Previous
        </button>

        <span
          className="min-w-16 text-center text-[11px]"
          style={{ color: "var(--text-muted)" }}
        >
          Page {page} of {totalPages}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="rounded-md border px-3 py-1.5 text-[11px] transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          style={{
            borderColor: "var(--border)",
            color: "var(--text)",
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
