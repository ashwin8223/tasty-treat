"use client";

import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { LoaderCircle, X } from "lucide-react";

import type {
  Category,
  CategoryInput,
  CuisineOption,
} from "@/features/categories/apiCategories";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

type CategoryFormValues = {
  name: string;
  cuisineId: string;
};

type CategoryFormDialogProps = {
  category: Category | null;
  cuisines: CuisineOption[];
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (values: CategoryInput) => void;
};

export function CategoryFormDialog({
  category,
  cuisines,
  isSaving,
  onClose,
  onSubmit,
}: CategoryFormDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    defaultValues: {
      name: category?.name ?? "",
      cuisineId: category?.cuisineId?.toString() ?? "",
    },
  });

  const handleClose = useCallback(() => {
    if (!isSaving) {
      onClose();
    }
  }, [isSaving, onClose]);

  useEscapeKey(handleClose, !isSaving);
  useLockBodyScroll();

  function submitForm(values: CategoryFormValues) {
    onSubmit({
      name: values.name.trim(),
      cuisineId: values.cuisineId ? Number(values.cuisineId) : null,
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="category-dialog-title"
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
            <h2 id="category-dialog-title" className="m-0 text-sm font-bold">
              {category ? "Edit category" : "Add category"}
            </h2>

            <p
              className="mb-0 mt-1 text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              Enter the category details below.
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

        <form onSubmit={handleSubmit(submitForm)} className="space-y-4 p-4">
          <div>
            <label
              htmlFor="category-name"
              className="mb-2 block text-[11px] font-semibold"
              style={{ color: "var(--text-secondary)" }}
            >
              Category name
            </label>

            <input
              id="category-name"
              type="text"
              placeholder="e.g. Burgers"
              disabled={isSaving}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "category-name-error" : undefined}
              {...register("name", {
                required: "Category name is required.",
                validate: (value) =>
                  value.trim().length > 0 || "Category name cannot be empty.",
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
                id="category-name-error"
                role="alert"
                className="mt-1 text-[10px]"
                style={{ color: "var(--accent)" }}
              >
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="category-cuisine"
              className="mb-2 block text-[11px] font-semibold"
              style={{ color: "var(--text-secondary)" }}
            >
              Cuisine
            </label>

            <select
              id="category-cuisine"
              disabled={isSaving}
              {...register("cuisineId")}
              className="h-11 w-full rounded-lg border px-3 text-xs outline-none disabled:opacity-60"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
            >
              <option value="">No cuisine assigned</option>

              {cuisines.map((cuisine) => (
                <option key={cuisine.id} value={cuisine.id}>
                  {cuisine.name || "Unnamed cuisine"}
                </option>
              ))}
            </select>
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
                : category
                  ? "Save changes"
                  : "Create category"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
