"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import {
  AlertTriangle,
  LoaderCircle,
  Pencil,
  Plus,
  Tags,
  Trash2,
  X,
} from "lucide-react";

import { PageHeading } from "../../components/ui/PageHeading";
import { Panel } from "../../components/ui/Panel";
import { PrimaryButton } from "../../components/ui/PrimaryButton";
import { SearchInput } from "../../components/ui/SearchInput";
import { SoftBadge } from "../../components/ui/SoftBadge";

import type { Category } from "./apiCategories";
import { useCategories } from "./useCategories";
import { useCreateCategory } from "./useCreateCategory";
import { useUpdateCategory } from "./useUpdateCategory";
import { useDeleteCategory } from "./useDeleteCategory";

interface CategoryFormValues {
  name: string;
  cuisineId: string;
}

const EMPTY_CATEGORIES: Category[] = [];

export function CategoriesPage() {
  const [search, setSearch] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(
    null,
  );

  const { data, isLoading, isError, error } = useCategories();

  const categories = data?.categories ?? EMPTY_CATEGORIES;
  const cuisines = data?.cuisines ?? [];

  const { create, isPending: isCreating } = useCreateCategory();
  const { update, isPending: isUpdating } = useUpdateCategory();
  const { remove, isPending: isDeleting } = useDeleteCategory();

  const isSaving = isCreating || isUpdating;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    defaultValues: {
      name: "",
      cuisineId: "",
    },
  });

  const filtered = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) return categories;

    return categories.filter((category) =>
      `${category.name ?? ""} ${category.cuisineName ?? ""}`
        .toLowerCase()
        .includes(searchValue),
    );
  }, [categories, search]);

  function openCreateDialog() {
    setEditingCategory(null);

    reset({
      name: "",
      cuisineId: "",
    });

    setIsDialogOpen(true);
  }

  function openEditDialog(category: Category) {
    setEditingCategory(category);

    reset({
      name: category.name ?? "",
      cuisineId: category.cuisineId?.toString() ?? "",
    });

    setIsDialogOpen(true);
  }

  function closeDialog() {
    if (isSaving) return;

    setIsDialogOpen(false);
    setEditingCategory(null);

    reset({
      name: "",
      cuisineId: "",
    });
  }

  function onSubmit(values: CategoryFormValues) {
    const payload = {
      name: values.name.trim(),
      cuisineId: values.cuisineId ? Number(values.cuisineId) : null,
    };

    if (editingCategory) {
      update(
        {
          id: editingCategory.id,
          ...payload,
        },
        {
          onSuccess: () => {
            setIsDialogOpen(false);
            setEditingCategory(null);
            reset();
          },
        },
      );

      return;
    }

    create(payload, {
      onSuccess: () => {
        setIsDialogOpen(false);
        reset();
      },
    });
  }

  function openDeleteDialog(category: Category) {
    if (category.itemCount > 0 || isDeleting) return;

    setCategoryToDelete(category);
  }

  function closeDeleteDialog() {
    if (isDeleting) return;

    setCategoryToDelete(null);
  }

  function confirmDelete() {
    if (!categoryToDelete || isDeleting) return;

    remove(categoryToDelete.id, {
      onSuccess: () => {
        setCategoryToDelete(null);
      },
    });
  }

  return (
    <div>
      <PageHeading
        title="Category management"
        description="Organize menu items into clear sections customers can browse."
        action={
          <PrimaryButton onClick={openCreateDialog}>
            <Plus size={16} /> Add category
          </PrimaryButton>
        }
      />

      <Panel
        title="Menu categories"
        description={`${categories.length} categories configured`}
        toolbar={
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search categories..."
          />
        }
      >
        {isLoading ? (
          <div
            className="flex items-center justify-center gap-2 p-10 text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            <LoaderCircle size={16} className="animate-spin" />
            Loading categories...
          </div>
        ) : isError ? (
          <p
            className="px-5 py-10 text-center text-xs"
            style={{ color: "var(--accent)" }}
          >
            {error instanceof Error
              ? error.message
              : "Unable to load categories. Please try again."}
          </p>
        ) : (
          <>
            <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((category) => (
                <article
                  key={category.id}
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
                      <Tags size={18} />
                    </span>

                    <SoftBadge tone="green">Active</SoftBadge>
                  </div>

                  <h3 className="mb-1 mt-4 text-sm font-bold">
                    {category.name || "Untitled category"}
                  </h3>

                  <p
                    className="m-0 min-h-5 text-[11px] leading-5"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {category.cuisineName || "No cuisine assigned"}
                  </p>

                  <div
                    className="mt-4 flex items-center justify-between border-t pt-3"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <span
                      className="text-[10px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {category.itemCount}{" "}
                      {category.itemCount === 1 ? "menu item" : "menu items"}
                    </span>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openEditDialog(category)}
                        className="inline-flex items-center gap-1 text-[10px] font-bold"
                        style={{ color: "var(--accent)" }}
                        aria-label={`Edit ${category.name ?? "category"}`}
                      >
                        <Pencil size={12} />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => openDeleteDialog(category)}
                        disabled={category.itemCount > 0 || isDeleting}
                        title={
                          category.itemCount > 0
                            ? "Reassign menu items before deleting this category."
                            : "Delete category"
                        }
                        className="inline-flex items-center gap-1 text-[10px] font-bold disabled:cursor-not-allowed disabled:opacity-40"
                        style={{ color: "var(--accent)" }}
                        aria-label={`Delete ${category.name ?? "category"}`}
                      >
                        <Trash2 size={12} />
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {!filtered.length && (
              <p
                className="px-5 py-10 text-center text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                {categories.length
                  ? "No categories match your search."
                  : "No categories found. Add your first category to get started."}
              </p>
            )}
          </>
        )}
      </Panel>

      <p className="mt-3 text-[10px]" style={{ color: "var(--text-muted)" }}>
        Category information is managed directly in Supabase.
      </p>

      {/* Add / Edit category dialog */}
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
                <h2
                  id="category-dialog-title"
                  className="m-0 text-sm font-bold"
                >
                  {editingCategory ? "Edit category" : "Add category"}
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
                  {...register("name", {
                    required: "Category name is required.",
                    validate: (value) =>
                      value.trim().length > 0 ||
                      "Category name cannot be empty.",
                  })}
                  className="h-11 w-full rounded-lg border px-3 text-xs outline-none disabled:opacity-60"
                  style={{
                    background: "var(--surface)",
                    borderColor: errors.name
                      ? "var(--accent)"
                      : "var(--border)",
                    color: "var(--text-primary)",
                  }}
                />

                {errors.name && (
                  <p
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
                    : editingCategory
                      ? "Save changes"
                      : "Create category"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* Delete category confirmation dialog */}
      {categoryToDelete && (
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
            aria-labelledby="delete-category-title"
            aria-describedby="delete-category-description"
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

              <h2 id="delete-category-title" className="m-0 text-sm font-bold">
                Delete category?
              </h2>

              <p
                id="delete-category-description"
                className="mb-0 mt-2 text-xs leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                Are you sure you want to delete{" "}
                <span
                  className="font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {categoryToDelete.name || "this category"}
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
                    Delete category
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
