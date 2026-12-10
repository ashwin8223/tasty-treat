import { LoaderCircle } from "lucide-react";

import { Panel } from "@/components/ui/Panel";
import { SearchInput } from "@/components/ui/SearchInput";

import type { TableRecord } from "../apiTables";
import { TableCard } from "./TableCard";
import { TablesPagination } from "./TablesPagination";

type TablesListProps = {
  tables: readonly TableRecord[];
  totalTables: number;
  totalItems: number;
  search: string;
  onSearchChange: (value: string) => void;
  isLoading: boolean;
  isError: boolean;
  error: unknown;
  isDeleting: boolean;
  isUpdating: boolean;
  page: number;
  pageSize: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  formatTableNumber: (tableNumber: number | null) => string;
  onEdit: (table: TableRecord) => void;
  onDelete: (table: TableRecord) => void;
  onToggleAvailability: (table: TableRecord) => void;
};

export function TablesList({
  tables,
  totalTables,
  totalItems,
  search,
  onSearchChange,
  isLoading,
  isError,
  error,
  isDeleting,
  isUpdating,
  page,
  pageSize,
  totalPages,
  onPageChange,
  onPageSizeChange,
  formatTableNumber,
  onEdit,
  onDelete,
  onToggleAvailability,
}: TablesListProps) {
  return (
    <Panel
      title="Dining tables"
      description={`${totalTables} tables configured`}
      toolbar={
        <SearchInput
          value={search}
          onChange={onSearchChange}
          placeholder="Search table or area..."
        />
      }
    >
      {isLoading ? (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center justify-center gap-2 p-10 text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
          Loading tables...
        </div>
      ) : isError ? (
        <p
          role="alert"
          className="px-5 py-10 text-center text-xs"
          style={{ color: "var(--accent)" }}
        >
          {error instanceof Error
            ? error.message
            : "Unable to load tables. Please try again."}
        </p>
      ) : (
        <>
          {tables.length > 0 ? (
            <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {tables.map((table) => (
                <TableCard
                  key={table.id}
                  table={table}
                  tableLabel={formatTableNumber(table.tableNumber)}
                  isDeleting={isDeleting}
                  isUpdating={isUpdating}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onToggleAvailability={onToggleAvailability}
                />
              ))}
            </div>
          ) : (
            <p
              className="px-5 py-10 text-center text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              {totalTables > 0
                ? "No tables match your search."
                : "No tables found. Add your first table to get started."}
            </p>
          )}

          {totalItems > 0 && (
            <TablesPagination
              page={page}
              pageSize={pageSize}
              totalItems={totalItems}
              totalPages={totalPages}
              onPageChange={onPageChange}
              onPageSizeChange={onPageSizeChange}
            />
          )}
        </>
      )}
    </Panel>
  );
}
