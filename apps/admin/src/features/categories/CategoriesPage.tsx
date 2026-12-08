"use client";

import { useMemo, useState } from "react";
import { LoaderCircle, Plus } from "lucide-react";

import { PageHeading } from "@/components/ui/PageHeading";
import { Panel } from "@/components/ui/Panel";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SearchInput } from "@/components/ui/SearchInput";

import { canManageAdminData } from "@/lib/auth/roles";
import type { Category, CategoryInput } from "./apiCategories";
import { CategoryCard } from "./components/CategoryCard";
import { CategoryFormDialog } from "./components/CategoryFormDialog";
import { DeleteCategoryDialog } from "./components/DeleteCategoryDialog";
import { useCurrentUserRole } from "@/features/auth/useCurrentUserRole";
import { useCategories } from "./useCategories";
import { useCreateCategory } from "./useCreateCategory";
import { useUpdateCategory } from "./useUpdateCategory";
import { useDeleteCategory } from "./useDeleteCategory";

const EMPTY_CATEGORIES: Category[] = [];

export function CategoriesPage() {
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(
    null,
  );

  const { data, isLoading, isError, error } = useCategories();
  const { data: role } = useCurrentUserRole();

  const categories = data?.categories ?? EMPTY_CATEGORIES;
  const cuisines = data?.cuisines ?? [];

  const canManage =
    role !== null && role !== undefined ? canManageAdminData(role) : false;

  const { create, isPending: isCreating } = useCreateCategory();
  const { update, isPending: isUpdating } = useUpdateCategory();
  const { remove, isPending: isDeleting } = useDeleteCategory();

  const isSaving = isCreating || isUpdating;

  const filteredCategories = useMemo(() => {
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
    setIsFormOpen(true);
  }

  function openEditDialog(category: Category) {
    setEditingCategory(category);
    setIsFormOpen(true);
  }

  function closeFormDialog() {
    if (isSaving) return;

    setIsFormOpen(false);
    setEditingCategory(null);
  }

  function handleFormSubmit(payload: CategoryInput) {
    if (!canManage || isSaving) return;

    if (editingCategory) {
      update(
        {
          id: editingCategory.id,
          ...payload,
        },
        {
          onSuccess: () => {
            setIsFormOpen(false);
            setEditingCategory(null);
          },
        },
      );

      return;
    }

    create(payload, {
      onSuccess: () => {
        setIsFormOpen(false);
      },
    });
  }

  function openDeleteDialog(category: Category) {
    if (!canManage || category.itemCount > 0 || isDeleting) return;

    setCategoryToDelete(category);
  }

  function closeDeleteDialog() {
    if (isDeleting) return;

    setCategoryToDelete(null);
  }

  function confirmDelete() {
    if (!canManage || !categoryToDelete || isDeleting) return;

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
          canManage ? (
            <PrimaryButton onClick={openCreateDialog}>
              <Plus size={16} />
              Add category
            </PrimaryButton>
          ) : undefined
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
              {filteredCategories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  canManage={canManage}
                  isDeleting={isDeleting}
                  onEdit={openEditDialog}
                  onDelete={openDeleteDialog}
                />
              ))}
            </div>

            {filteredCategories.length === 0 && (
              <p
                className="px-5 py-10 text-center text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                {categories.length > 0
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

      {isFormOpen && (
        <CategoryFormDialog
          category={editingCategory}
          cuisines={cuisines}
          isSaving={isSaving}
          onClose={closeFormDialog}
          onSubmit={handleFormSubmit}
        />
      )}

      {categoryToDelete && (
        <DeleteCategoryDialog
          category={categoryToDelete}
          isDeleting={isDeleting}
          onClose={closeDeleteDialog}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
}
