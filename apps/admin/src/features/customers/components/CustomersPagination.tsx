import { ChevronLeft, ChevronRight } from "lucide-react";

interface CustomersPaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export function CustomersPagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: CustomersPaginationProps) {
  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);

  return (
    <div
      className="flex flex-col items-center justify-between gap-3 border-t px-4 py-3 sm:flex-row"
      style={{ borderColor: "var(--border)" }}
    >
      <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
        Showing {start}–{end} of {totalItems} customers
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          aria-label="Previous page"
          className="flex h-8 w-8 items-center justify-center rounded-lg border disabled:opacity-40"
          style={{
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
        >
          <ChevronLeft size={16} />
        </button>

        <span
          className="text-xs font-semibold tabular-nums"
          style={{ color: "var(--text-secondary)" }}
        >
          Page {currentPage} of {totalPages}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          aria-label="Next page"
          className="flex h-8 w-8 items-center justify-center rounded-lg border disabled:opacity-40"
          style={{
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
