"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Plus } from "lucide-react";

import { PageHeading } from "@/components/ui/PageHeading";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

import type { TableRecord } from "./apiTables";
import type { TableFormValues } from "./types";

import { useTables } from "./useTables";
import { useCreateTable } from "./useCreateTable";
import { useUpdateTable } from "./useUpdateTable";
import { useDeleteTable } from "./useDeleteTable";

import { TableSummary } from "./components/TableSummary";
import { TablesList } from "./components/TablesList";
import { TableFormDialog } from "./components/TableFormDialog";
import { DeleteTableDialog } from "./components/DeleteTableDialog";

const EMPTY_TABLES: TableRecord[] = [];

const EMPTY_FORM: TableFormValues = {
  tableNumber: "",
  capacity: "",
  location: "Regular Dining",
  isAvailable: true,
};

function formatTableNumber(tableNumber: number | null): string {
  if (tableNumber === null) return "Unnumbered table";

  return `T-${String(tableNumber).padStart(2, "0")}`;
}

export function TablesPage() {
  const [search, setSearch] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTable, setEditingTable] = useState<TableRecord | null>(null);
  const [tableToDelete, setTableToDelete] = useState<TableRecord | null>(null);

  const { data, isLoading, isError, error } = useTables();

  const tables = data ?? EMPTY_TABLES;

  const { create, isPending: isCreating } = useCreateTable();
  const { update, isPending: isUpdating } = useUpdateTable();
  const { remove, isPending: isDeleting } = useDeleteTable();

  const isSaving = isCreating || isUpdating;

  const {
    register,
    control,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TableFormValues>({
    defaultValues: EMPTY_FORM,
  });

  const filtered = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) return tables;

    return tables.filter((table) => {
      const tableLabel = formatTableNumber(table.tableNumber);

      return `${tableLabel} ${table.tableNumber ?? ""} ${
        table.location ?? ""
      } ${table.capacity ?? ""}`
        .toLowerCase()
        .includes(searchValue);
    });
  }, [tables, search]);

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

  function openCreateDialog() {
    if (isSaving) return;

    setEditingTable(null);
    reset(EMPTY_FORM);
    setIsDialogOpen(true);
  }

  function openEditDialog(table: TableRecord) {
    if (isSaving) return;

    setEditingTable(table);

    reset({
      tableNumber: table.tableNumber?.toString() ?? "",
      capacity: table.capacity?.toString() ?? "",
      location: table.location ?? "Regular Dining",
      isAvailable: table.isAvailable === true,
    });

    setIsDialogOpen(true);
  }

  function closeDialog() {
    if (isSaving) return;

    setIsDialogOpen(false);
    setEditingTable(null);
    reset(EMPTY_FORM);
  }

  function onSubmit(values: TableFormValues) {
    const payload = {
      tableNumber: Number(values.tableNumber),
      capacity: Number(values.capacity),
      location: values.location.trim() || "Regular Dining",
      isAvailable: values.isAvailable,
    };

    if (editingTable) {
      update(
        {
          id: editingTable.id,
          updates: payload,
        },
        {
          onSuccess: () => {
            setIsDialogOpen(false);
            setEditingTable(null);
            reset(EMPTY_FORM);
          },
        },
      );

      return;
    }

    create(payload, {
      onSuccess: () => {
        setIsDialogOpen(false);
        reset(EMPTY_FORM);
      },
    });
  }

  function toggleAvailability(table: TableRecord) {
    update({
      id: table.id,
      updates: {
        isAvailable: table.isAvailable !== true,
      },
    });
  }

  function openDeleteDialog(table: TableRecord) {
    if (isDeleting) return;

    setTableToDelete(table);
  }

  function closeDeleteDialog() {
    if (isDeleting) return;

    setTableToDelete(null);
  }

  function confirmDelete() {
    if (!tableToDelete || isDeleting) return;

    remove(tableToDelete.id, {
      onSuccess: () => {
        setTableToDelete(null);
      },
    });
  }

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

      <TableSummary
        totalTables={tables.length}
        availableCount={availableCount}
        unavailableCount={unavailableCount}
        totalSeats={totalSeats}
      />

      <TablesList
        tables={filtered}
        totalTables={tables.length}
        search={search}
        onSearchChange={setSearch}
        isLoading={isLoading}
        isError={isError}
        error={error}
        isDeleting={isDeleting}
        isUpdating={isUpdating}
        formatTableNumber={formatTableNumber}
        onEdit={openEditDialog}
        onDelete={openDeleteDialog}
        onToggleAvailability={toggleAvailability}
      />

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
