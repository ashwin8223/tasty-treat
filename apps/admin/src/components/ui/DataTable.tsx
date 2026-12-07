import type { ReactNode } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

type DataTableHeading =
  | string
  | {
      label: string;
      sortKey?: string;
    };

type DataTableProps = {
  headings: DataTableHeading[];
  children: ReactNode;
  sortKey?: string;
  sortDirection?: "asc" | "desc";
  onSort?: (key: string) => void;
};

export function DataTable({
  headings,
  children,
  sortKey,
  sortDirection,
  onSort,
}: DataTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-[11px]">
        <thead>
          <tr>
            {headings.map((heading) => {
              const label =
                typeof heading === "string" ? heading : heading.label;
              const headingSortKey =
                typeof heading === "string" ? undefined : heading.sortKey;
              const handleSort = onSort;
              const isSortable = Boolean(headingSortKey && handleSort);
              const isActive = headingSortKey === sortKey;

              return (
                <th
                  key={label}
                  aria-sort={
                    isActive
                      ? sortDirection === "asc"
                        ? "ascending"
                        : "descending"
                      : "none"
                  }
                  className="border-b px-4 py-3 text-[9px] font-bold uppercase tracking-wider sm:px-5"
                  style={{
                    color: "var(--text-muted)",
                    borderColor: "var(--border)",
                  }}
                >
                  {isSortable && handleSort && headingSortKey ? (
                    <button
                      type="button"
                      onClick={() => handleSort(headingSortKey)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-(--text-primary)"
                      aria-label={`Sort by ${label}`}
                    >
                      {label}
                      {isActive ? (
                        sortDirection === "asc" ? (
                          <ArrowUp size={12} />
                        ) : (
                          <ArrowDown size={12} />
                        )
                      ) : (
                        <ArrowUpDown size={12} />
                      )}
                    </button>
                  ) : (
                    label
                  )}
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
