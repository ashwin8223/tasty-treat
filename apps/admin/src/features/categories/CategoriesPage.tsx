"use client";

import { Plus } from "lucide-react";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { PageHeading } from "@/components/ui/PageHeading";
import { Panel } from "@/components/ui/Panel";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SearchInput } from "@/components/ui/SearchInput";
import { canManageAdminData } from "@/lib/auth/roles";
import { useCurrentUserRole } from "@/features/auth/hooks/useCurrentUserRole";

import type { Category } from "./types";

import { CategoryCard } from "./components/CategoryCard";
import { CategoryFormDialog } from "./components/CategoryFormDialog";
import { CategoriesPagination } from "./components/CategoriesPagination";
import { DeleteCategoryDialog } from "./components/DeleteCategoryDialog";
import { useCategories } from "./hooks/useCategories";
import { useCategoriesManagement } from "./hooks/useCategoriesManagement";
import { useCategoriesTable } from "./hooks/useCategoriesTable";

const EMPTY_CATEGORIES: Category[] = [];

export function CategoriesPage() {
  const { data, isLoading, isError, error } = useCategories();
  const { data: role } = useCurrentUserRole();

  const categories = data?.categories ?? EMPTY_CATEGORIES;
  const cuisines = data?.cuisines ?? [];

  const canManage =
    role !== null && role !== undefined ? canManageAdminData(role) : false;

  const {
    search,
    pageSize,
    currentPage,
    totalPages,
    filteredCategories,
    paginatedCategories,
    handleSearchChange,
    handlePageChange,
    handlePageSizeChange,
  } = useCategoriesTable({ categories });

  const {
    isFormOpen,
    editingCategory,
    categoryToDelete,
    isSaving,
    isDeleting,
    openCreateDialog,
    openEditDialog,
    closeFormDialog,
    handleFormSubmit,
    openDeleteDialog,
    closeDeleteDialog,
    confirmDelete,
  } = useCategoriesManagement({ canManage });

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

      {isLoading ? (
        <div
          className="flex min-h-80 items-center justify-center rounded-xl border"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <LoadingSpinner size="lg" label="Loading categories..." />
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
              : "Unable to load categories. Please try again."}
          </p>
        </div>
      ) : (
        <Panel
          title="Menu categories"
          description={`${categories.length} categories configured`}
          toolbar={
            <div className="flex w-full min-w-0 sm:w-80">
              <SearchInput
                value={search}
                onChange={handleSearchChange}
                placeholder="Search categories..."
              />
            </div>
          }
        >
          <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
            {paginatedCategories.map((category) => (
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

          <CategoriesPagination
            page={currentPage}
            pageSize={pageSize}
            totalItems={filteredCategories.length}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        </Panel>
      )}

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
