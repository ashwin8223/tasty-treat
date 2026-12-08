"use client";

import { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { LoaderCircle, X } from "lucide-react";

import { useBackdropClose } from "@/hooks/useBackdropClose";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

import type { Cuisine } from "../apiCuisines";

type CuisineFormValues = {
  name: string;
};

type CuisineFormDialogProps = {
  cuisine: Cuisine | null;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (values: CuisineFormValues) => void;
};

export function CuisineFormDialog({
  cuisine,
  isSaving,
  onClose,
  onSubmit,
}: CuisineFormDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CuisineFormValues>({
    defaultValues: {
      name: cuisine?.name ?? "",
    },
  });

  const handleClose = useCallback(() => {
    if (!isSaving) {
      onClose();
    }
  }, [isSaving, onClose]);

  const handleBackdropMouseDown = useBackdropClose(handleClose, !isSaving);

  useEscapeKey(handleClose, !isSaving);
  useLockBodyScroll();

  useEffect(() => {
    reset({ name: cuisine?.name ?? "" });
  }, [cuisine, reset]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onMouseDown={handleBackdropMouseDown}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="cuisine-dialog-title"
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
            <h2 id="cuisine-dialog-title" className="m-0 text-sm font-bold">
              {cuisine ? "Edit cuisine" : "Add cuisine"}
            </h2>

            <p
              className="mb-0 mt-1 text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              Enter the cuisine name below.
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
            <X size={17} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4">
          <div>
            <label
              htmlFor="cuisine-name"
              className="mb-2 block text-[11px] font-semibold"
              style={{ color: "var(--text-secondary)" }}
            >
              Cuisine name
            </label>

            <input
              id="cuisine-name"
              type="text"
              placeholder="e.g. Indian"
              disabled={isSaving}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "cuisine-name-error" : undefined}
              {...register("name", {
                required: "Cuisine name is required.",
                validate: (value) =>
                  value.trim().length > 0 || "Cuisine name cannot be empty.",
              })}
              className="h-11 w-full rounded-lg border px-3 text-xs outline-none disabled:opacity-60"
              style={{
                background: "var(--surface)",
                borderColor: errors.name ? "var(--accent)" : "var(--border)",
                color: "var(--text-primary)",
              }}
            />

            {errors.name && (
              <p
                id="cuisine-name-error"
                role="alert"
                className="mt-1 text-[10px]"
                style={{ color: "var(--accent)" }}
              >
                {errors.name.message}
              </p>
            )}
          </div>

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
              {isSaving && <LoaderCircle size={14} className="animate-spin" />}

              {isSaving
                ? "Saving..."
                : cuisine
                  ? "Save changes"
                  : "Create cuisine"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
