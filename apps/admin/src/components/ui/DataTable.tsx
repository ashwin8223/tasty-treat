import type { ReactNode } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

type DataTableHeading =
  | string
  | {
      label: string;
      sortKey?: string;
    };

type DataTableProps = {
  headings: readonly DataTableHeading[];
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

              const isSortable = Boolean(headingSortKey && onSort);
              const isActive = isSortable && headingSortKey === sortKey;

              return (
                <th
                  key={label}
                  scope="col"
                  aria-sort={
                    isSortable
                      ? isActive
                        ? sortDirection === "asc"
                          ? "ascending"
                          : sortDirection === "desc"
                            ? "descending"
                            : "none"
                        : "none"
                      : undefined
                  }
                  className="border-b px-4 py-3 text-[9px] font-bold uppercase tracking-wider sm:px-5"
                  style={{
                    color: "var(--text-muted)",
                    borderColor: "var(--border)",
                  }}
                >
                  {isSortable && headingSortKey && onSort ? (
                    <button
                      type="button"
                      onClick={() => onSort(headingSortKey)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-(--text-primary)"
                      aria-label={`Sort by ${label}`}
                    >
                      {label}

                      {isActive ? (
                        sortDirection === "asc" ? (
                          <ArrowUp size={12} aria-hidden="true" />
                        ) : sortDirection === "desc" ? (
                          <ArrowDown size={12} aria-hidden="true" />
                        ) : (
                          <ArrowUpDown size={12} aria-hidden="true" />
                        )
                      ) : (
                        <ArrowUpDown size={12} aria-hidden="true" />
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
