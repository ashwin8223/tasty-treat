"use client";

import type { SubmitEventHandler } from "react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { TableFormValues } from "../types";

import { LoaderCircle, X } from "lucide-react";

type TableFormDialogProps = {
  isEditing: boolean;
  isSaving: boolean;
  register: UseFormRegister<TableFormValues>;
  errors: FieldErrors<TableFormValues>;
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  onClose: () => void;
};

// Validates that numeric table fields contain positive whole numbers.
function validatePositiveInteger(value: string): true | string {
  return (
    (Number.isInteger(Number(value)) && Number(value) > 0) ||
    "Enter a valid positive whole number."
  );
}

export function TableFormDialog({
  isEditing,
  isSaving,
  register,
  errors,
  onSubmit,
  onClose,
}: TableFormDialogProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0, 0, 0, 0.45)" }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="table-dialog-title"
        aria-describedby="table-dialog-description"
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
              {isEditing ? "Edit table" : "Add table"}
            </h2>

            <p
              id="table-dialog-description"
              className="mb-0 mt-1 text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              Enter the table details below.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="rounded-lg p-2 disabled:opacity-50"
            style={{ color: "var(--text-muted)" }}
            aria-label="Close dialog"
          >
            <X size={17} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 p-4">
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
                validate: validatePositiveInteger,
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
                validate: validatePositiveInteger,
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

          <label
            htmlFor="table-availability"
            className="flex cursor-pointer items-center gap-3 rounded-lg border p-3"
            style={{ borderColor: "var(--border)" }}
          >
            <input
              id="table-availability"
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

          <div
            className="flex justify-end gap-2 border-t pt-4"
            style={{ borderColor: "var(--border)" }}
          >
            <button
              type="button"
              onClick={onClose}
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
              {isSaving && <LoaderCircle size={14} className="animate-spin" />}

              {isSaving
                ? "Saving..."
                : isEditing
                  ? "Save changes"
                  : "Create table"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
