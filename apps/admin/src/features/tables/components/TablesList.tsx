import { Panel } from "@/components/ui/Panel";
import { SearchInput } from "@/components/ui/SearchInput";

import type { TableRecord } from "../api/apiTables";
import { TableCard } from "./TableCard";
import { TablesPagination } from "./TablesPagination";

type TablesListProps = {
  tables: readonly TableRecord[];
  totalTables: number;
  totalItems: number;
  search: string;
  onSearchChange: (value: string) => void;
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
        <div className="flex w-full min-w-0 sm:w-80">
          <SearchInput
            value={search}
            onChange={onSearchChange}
            placeholder="Search table or area..."
          />
        </div>
      }
    >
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
    </Panel>
  );
}
