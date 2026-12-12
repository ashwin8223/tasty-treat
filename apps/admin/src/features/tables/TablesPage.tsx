"use client";

import { Plus } from "lucide-react";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { PageHeading } from "@/components/ui/PageHeading";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

import type { TableRecord } from "./api/apiTables";

import { useTables } from "./hooks/useTables";
import { useTablesTable } from "./hooks/useTablesTable";
import { useTablesManagement } from "./hooks/useTablesManagement";

import { TableSummary } from "./components/TableSummary";
import { TablesList } from "./components/TablesList";
import { TableFormDialog } from "./components/TableFormDialog";
import { DeleteTableDialog } from "./components/DeleteTableDialog";

const EMPTY_TABLES: TableRecord[] = [];

function formatTableNumber(tableNumber: number | null): string {
  if (tableNumber === null) return "Unnumbered table";

  return `T-${String(tableNumber).padStart(2, "0")}`;
}

export function TablesPage() {
  const { data, isLoading, isError, error } = useTables();

  const tables = data ?? EMPTY_TABLES;

  const {
    search,
    pageSize,
    currentPage,
    totalPages,
    filteredTables,
    paginatedTables,
    handleSearchChange,
    handlePageChange,
    handlePageSizeChange,
  } = useTablesTable({ tables });

  const {
    isDialogOpen,
    editingTable,
    tableToDelete,
    isSaving,
    isUpdating,
    isDeleting,
    register,
    control,
    setValue,
    handleSubmit,
    errors,
    onSubmit,
    openCreateDialog,
    openEditDialog,
    closeDialog,
    toggleAvailability,
    openDeleteDialog,
    closeDeleteDialog,
    confirmDelete,
  } = useTablesManagement();

  const { availableCount, totalSeats } = tables.reduce(
    (summary, table) => {
      if (table.isAvailable === true) {
        summary.availableCount += 1;
      }

      summary.totalSeats += table.capacity ?? 0;

      return summary;
    },
    {
      availableCount: 0,
      totalSeats: 0,
    },
  );

  const unavailableCount = tables.length - availableCount;

  return (
    <div>
      <PageHeading
        title="Table management"
        description="Manage dining areas, seating capacity and table availability."
        action={
          <PrimaryButton onClick={openCreateDialog}>
            <Plus size={16} /> Add table
          </PrimaryButton>
        }
      />

      {isLoading ? (
        <div
          className="flex min-h-80 items-center justify-center rounded-xl border"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <LoadingSpinner size="lg" label="Loading tables..." />
        </div>
      ) : isError ? (
        <div
          role="alert"
          className="rounded-xl border px-5 py-10 text-center"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <p
            className="mb-0 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            {error instanceof Error
              ? error.message
              : "Unable to load tables. Please try again."}
          </p>
        </div>
      ) : (
        <>
          <TableSummary
            totalTables={tables.length}
            availableCount={availableCount}
            unavailableCount={unavailableCount}
            totalSeats={totalSeats}
          />

          <TablesList
            tables={paginatedTables}
            totalTables={tables.length}
            totalItems={filteredTables.length}
            search={search}
            onSearchChange={handleSearchChange}
            isDeleting={isDeleting}
            isUpdating={isUpdating}
            page={currentPage}
            pageSize={pageSize}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
            formatTableNumber={formatTableNumber}
            onEdit={openEditDialog}
            onDelete={openDeleteDialog}
            onToggleAvailability={toggleAvailability}
          />
        </>
      )}

      <p className="mt-3 text-[10px]" style={{ color: "var(--text-muted)" }}>
        Table details and availability are saved directly in Supabase.
        Reservation and occupancy workflows will be connected separately.
      </p>

      {isDialogOpen && (
        <TableFormDialog
          isEditing={!!editingTable}
          isSaving={isSaving}
          register={register}
          control={control}
          setValue={setValue}
          errors={errors}
          onSubmit={handleSubmit(onSubmit)}
          onClose={closeDialog}
        />
      )}

      {tableToDelete && (
        <DeleteTableDialog
          tableLabel={formatTableNumber(tableToDelete.tableNumber)}
          isDeleting={isDeleting}
          onClose={closeDeleteDialog}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
}
