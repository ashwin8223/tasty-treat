"use client";

import { useCallback } from "react";

import type { SubmitEventHandler } from "react";
import type {
  Control,
  FieldErrors,
  UseFormRegister,
  UseFormSetValue,
} from "react-hook-form";
import type { TableFormValues } from "../types";

import { LoaderCircle, X } from "lucide-react";

import { useBackdropClose } from "@/hooks/useBackdropClose";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

import { TableFormFields } from "./TableFormFields";

type TableFormDialogProps = {
  isEditing: boolean;
  isSaving: boolean;
  register: UseFormRegister<TableFormValues>;
  control: Control<TableFormValues>;
  setValue: UseFormSetValue<TableFormValues>;
  errors: FieldErrors<TableFormValues>;
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  onClose: () => void;
};

export function TableFormDialog({
  isEditing,
  isSaving,
  register,
  control,
  setValue,
  errors,
  onSubmit,
  onClose,
}: TableFormDialogProps) {
  const handleClose = useCallback(() => {
    if (!isSaving) {
      onClose();
    }
  }, [isSaving, onClose]);

  const handleBackdropMouseDown = useBackdropClose(handleClose, !isSaving);

  useEscapeKey(handleClose, !isSaving);
  useLockBodyScroll();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onMouseDown={handleBackdropMouseDown}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="table-dialog-title"
        aria-describedby="table-dialog-description"
        aria-busy={isSaving}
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
            onClick={handleClose}
            disabled={isSaving}
            className="rounded-lg p-2 disabled:opacity-50"
            style={{ color: "var(--text-muted)" }}
            aria-label="Close dialog"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 p-4">
          <TableFormFields
            register={register}
            control={control}
            setValue={setValue}
            errors={errors}
            disabled={isSaving}
          />

          <div
            className="flex justify-end gap-2 border-t pt-4"
            style={{ borderColor: "var(--border)" }}
          >
            <button
              type="button"
              onClick={handleClose}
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
                <LoaderCircle
                  size={14}
                  className="animate-spin"
                  aria-hidden="true"
                />
              )}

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
