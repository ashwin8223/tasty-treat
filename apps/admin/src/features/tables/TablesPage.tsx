"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import {
  AlertTriangle,
  Armchair,
  LoaderCircle,
  Pencil,
  Plus,
  Trash2,
  Users,
  X,
} from "lucide-react";

import { PageHeading } from "../../components/ui/PageHeading";
import { Panel } from "../../components/ui/Panel";
import { PrimaryButton } from "../../components/ui/PrimaryButton";
import { SearchInput } from "../../components/ui/SearchInput";
import { SoftBadge } from "../../components/ui/SoftBadge";

import type { TableRecord } from "./apiTables";
import { useTables } from "./useTables";
import { useCreateTable } from "./useCreateTable";
import { useUpdateTable } from "./useUpdateTable";
import { useDeleteTable } from "./useDeleteTable";

interface TableFormValues {
  tableNumber: string;
  capacity: string;
  location: string;
  isAvailable: boolean;
}

const EMPTY_TABLES: TableRecord[] = [];

const EMPTY_FORM: TableFormValues = {
  tableNumber: "",
  capacity: "",
  location: "",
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

  const availableCount = tables.filter(
    (table) => table.isAvailable === true,
  ).length;

  const unavailableCount = tables.length - availableCount;

  const totalSeats = tables.reduce(
    (sum, table) => sum + (table.capacity ?? 0),
    0,
  );

  function openCreateDialog() {
    setEditingTable(null);
    reset(EMPTY_FORM);
    setIsDialogOpen(true);
  }

  function openEditDialog(table: TableRecord) {
    setEditingTable(table);

    reset({
      tableNumber: table.tableNumber?.toString() ?? "",
      capacity: table.capacity?.toString() ?? "",
      location: table.location ?? "",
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
      location: values.location.trim() || null,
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

      {/* Summary cards */}

      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          {
            label: "Total tables",
            value: tables.length,
            icon: Armchair,
          },
          {
            label: "Available",
            value: availableCount,
            icon: Armchair,
          },
          {
            label: "Unavailable",
            value: unavailableCount,
            icon: Armchair,
          },
          {
            label: "Total seats",
            value: totalSeats,
            icon: Users,
          },
        ].map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-xl border p-4 shadow-(--shadow)"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-center justify-between">
              <span
                className="text-[11px] font-semibold"
                style={{ color: "var(--text-secondary)" }}
              >
                {label}
              </span>

              <Icon size={18} style={{ color: "var(--accent)" }} />
            </div>

            <p className="mb-0 mt-3 text-2xl font-extrabold">{value}</p>
          </div>
        ))}
      </div>

      {/* Tables list */}

      <Panel
        title="Dining tables"
        description={`${tables.length} tables configured`}
        toolbar={
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search table or area..."
          />
        }
      >
        {isLoading ? (
          <div
            className="flex items-center justify-center gap-2 p-10 text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            <LoaderCircle size={16} className="animate-spin" />
            Loading tables...
          </div>
        ) : isError ? (
          <p
            className="px-5 py-10 text-center text-xs"
            style={{ color: "var(--accent)" }}
          >
            {error instanceof Error
              ? error.message
              : "Unable to load tables. Please try again."}
          </p>
        ) : (
          <>
            <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((table) => {
                const isAvailable = table.isAvailable === true;

                return (
                  <article
                    key={table.id}
                    className="rounded-xl border p-4"
                    style={{
                      borderColor: "var(--border)",
                      background: "var(--surface)",
                    }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className="grid h-10 w-10 place-items-center rounded-lg"
                        style={{
                          background: "var(--accent-soft)",
                          color: "var(--accent)",
                        }}
                      >
                        <Armchair size={18} />
                      </span>

                      <SoftBadge tone={isAvailable ? "green" : "neutral"}>
                        {isAvailable ? "Available" : "Unavailable"}
                      </SoftBadge>
                    </div>

                    <h3 className="mb-1 mt-4 text-lg font-extrabold">
                      {formatTableNumber(table.tableNumber)}
                    </h3>

                    <p
                      className="m-0 min-h-5 text-[11px]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {table.location || "Location not specified"}
                    </p>

                    <div
                      className="mt-4 flex items-center justify-between border-t pt-3"
                      style={{ borderColor: "var(--border-subtle)" }}
                    >
                      <span
                        className="text-[10px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {table.capacity === null
                          ? "Capacity not set"
                          : `${table.capacity} ${
                              table.capacity === 1 ? "seat" : "seats"
                            }`}
                      </span>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openEditDialog(table)}
                          className="inline-flex items-center gap-1 text-[10px] font-bold"
                          style={{ color: "var(--accent)" }}
                          aria-label={`Edit ${formatTableNumber(
                            table.tableNumber,
                          )}`}
                        >
                          <Pencil size={12} />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => openDeleteDialog(table)}
                          disabled={isDeleting}
                          className="inline-flex items-center gap-1 text-[10px] font-bold disabled:cursor-not-allowed disabled:opacity-40"
                          style={{ color: "var(--accent)" }}
                          aria-label={`Delete ${formatTableNumber(
                            table.tableNumber,
                          )}`}
                        >
                          <Trash2 size={12} />
                          Delete
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleAvailability(table)}
                      disabled={isUpdating}
                      className="mt-3 w-full rounded-lg border px-3 py-2 text-[10px] font-bold disabled:cursor-not-allowed disabled:opacity-50"
                      style={{
                        borderColor: "var(--border)",
                        color: "var(--accent)",
                      }}
                    >
                      Set {isAvailable ? "unavailable" : "available"}
                    </button>
                  </article>
                );
              })}
            </div>

            {!filtered.length && (
              <p
                className="px-5 py-10 text-center text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                {tables.length
                  ? "No tables match your search."
                  : "No tables found. Add your first table to get started."}
              </p>
            )}
          </>
        )}
      </Panel>

      <p className="mt-3 text-[10px]" style={{ color: "var(--text-muted)" }}>
        Table details and availability are saved directly in Supabase.
        Reservation and occupancy workflows will be connected separately.
      </p>

      {/* Add / Edit table dialog */}

      {isDialogOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0, 0, 0, 0.45)" }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDialog();
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="table-dialog-title"
            className="w-full max-w-md overflow-hidden rounded-xl border shadow-(--shadow)"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div
              className="flex items-center justify-between border-b p-4"
              style={{ borderColor: "var(--border)" }}
            >
              <div>
                <h2 id="table-dialog-title" className="m-0 text-sm font-bold">
                  {editingTable ? "Edit table" : "Add table"}
                </h2>

                <p
                  className="mb-0 mt-1 text-[10px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  Enter the table details below.
                </p>
              </div>

              <button
                type="button"
                onClick={closeDialog}
                disabled={isSaving}
                className="rounded-lg p-2 disabled:opacity-50"
                style={{ color: "var(--text-muted)" }}
                aria-label="Close dialog"
              >
                <X size={17} />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4">
              {/* Table number */}

              <div>
                <label
                  htmlFor="table-number"
                  className="mb-2 block text-[11px] font-semibold"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Table number
                </label>

                <input
                  id="table-number"
                  type="number"
                  min="1"
                  step="1"
                  placeholder="e.g. 1"
                  disabled={isSaving}
                  {...register("tableNumber", {
                    required: "Table number is required.",
                    validate: (value) =>
                      (Number.isInteger(Number(value)) && Number(value) > 0) ||
                      "Enter a valid positive whole number.",
                  })}
                  className="h-11 w-full rounded-lg border px-3 text-xs outline-none disabled:opacity-60"
                  style={{
                    background: "var(--surface)",
                    borderColor: errors.tableNumber
                      ? "var(--accent)"
                      : "var(--border)",
                    color: "var(--text-primary)",
                  }}
                />

                {errors.tableNumber && (
                  <p
                    className="mt-1 text-[10px]"
                    style={{ color: "var(--accent)" }}
                  >
                    {errors.tableNumber.message}
                  </p>
                )}
              </div>

              {/* Seating capacity */}

              <div>
                <label
                  htmlFor="table-capacity"
                  className="mb-2 block text-[11px] font-semibold"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Seating capacity
                </label>

                <input
                  id="table-capacity"
                  type="number"
                  min="1"
                  step="1"
                  placeholder="e.g. 4"
                  disabled={isSaving}
                  {...register("capacity", {
                    required: "Seating capacity is required.",
                    validate: (value) =>
                      (Number.isInteger(Number(value)) && Number(value) > 0) ||
                      "Enter a valid positive whole number.",
                  })}
                  className="h-11 w-full rounded-lg border px-3 text-xs outline-none disabled:opacity-60"
                  style={{
                    background: "var(--surface)",
                    borderColor: errors.capacity
                      ? "var(--accent)"
                      : "var(--border)",
                    color: "var(--text-primary)",
                  }}
                />

                {errors.capacity && (
                  <p
                    className="mt-1 text-[10px]"
                    style={{ color: "var(--accent)" }}
                  >
                    {errors.capacity.message}
                  </p>
                )}
              </div>

              {/* Dining area */}

              <div>
                <label
                  htmlFor="table-location"
                  className="mb-2 block text-[11px] font-semibold"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Dining area
                </label>

                <input
                  id="table-location"
                  type="text"
                  placeholder="e.g. Main dining, Window, Patio"
                  disabled={isSaving}
                  {...register("location")}
                  className="h-11 w-full rounded-lg border px-3 text-xs outline-none disabled:opacity-60"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--border)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              {/* Availability */}

              <label
                className="flex cursor-pointer items-center gap-3 rounded-lg border p-3"
                style={{ borderColor: "var(--border)" }}
              >
                <input
                  type="checkbox"
                  disabled={isSaving}
                  {...register("isAvailable")}
                  className="h-4 w-4"
                  style={{ accentColor: "var(--accent)" }}
                />

                <span>
                  <span
                    className="block text-[11px] font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Available for use
                  </span>

                  <span
                    className="mt-1 block text-[10px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Mark this table as available.
                  </span>
                </span>
              </label>

              {/* Form actions */}

              <div
                className="flex justify-end gap-2 border-t pt-4"
                style={{ borderColor: "var(--border)" }}
              >
                <button
                  type="button"
                  onClick={closeDialog}
                  disabled={isSaving}
                  className="h-10 rounded-lg border px-4 text-xs font-semibold disabled:opacity-50"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--text-secondary)",
                  }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
                  style={{ background: "var(--accent)" }}
                >
                  {isSaving && (
                    <LoaderCircle size={14} className="animate-spin" />
                  )}

                  {isSaving
                    ? "Saving..."
                    : editingTable
                      ? "Save changes"
                      : "Create table"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* Delete table confirmation dialog */}

      {tableToDelete && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center p-4"
          style={{ background: "rgba(0, 0, 0, 0.45)" }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDeleteDialog();
            }
          }}
        >
          <section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-table-title"
            aria-describedby="delete-table-description"
            className="w-full max-w-sm overflow-hidden rounded-xl border shadow-(--shadow)"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="p-5">
              <div
                className="mb-4 grid h-11 w-11 place-items-center rounded-xl"
                style={{
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                <AlertTriangle size={21} />
              </div>

              <h2 id="delete-table-title" className="m-0 text-sm font-bold">
                Delete table?
              </h2>

              <p
                id="delete-table-description"
                className="mb-0 mt-2 text-xs leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                Are you sure you want to delete{" "}
                <span
                  className="font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {formatTableNumber(tableToDelete.tableNumber)}
                </span>
                ? This action cannot be undone.
              </p>
            </div>

            <div
              className="flex justify-end gap-2 border-t p-4"
              style={{ borderColor: "var(--border)" }}
            >
              <button
                type="button"
                onClick={closeDeleteDialog}
                disabled={isDeleting}
                className="h-10 rounded-lg border px-4 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-secondary)",
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                disabled={isDeleting}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
                style={{ background: "var(--accent)" }}
              >
                {isDeleting ? (
                  <>
                    <LoaderCircle size={14} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={14} />
                    Delete table
                  </>
                )}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
