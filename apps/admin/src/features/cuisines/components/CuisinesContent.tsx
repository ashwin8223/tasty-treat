"use client";

import { Panel } from "@/components/ui/Panel";
import { SearchInput } from "@/components/ui/SearchInput";

import type { useCuisinesPage } from "../hooks/useCuisinesPage";

import { CuisineCard } from "./CuisineCard";
import { CuisineFormDialog } from "./CuisineFormDialog";
import { DeleteCuisineDialog } from "./DeleteCuisineDialog";

type CuisinesContentProps = Pick<
  ReturnType<typeof useCuisinesPage>,
  | "cuisines"
  | "filteredCuisines"
  | "search"
  | "canManage"
  | "isSaving"
  | "isDeleting"
  | "isDialogOpen"
  | "editingCuisine"
  | "cuisineToDelete"
  | "setSearch"
  | "openEditDialog"
  | "closeDialog"
  | "handleFormSubmit"
  | "openDeleteDialog"
  | "closeDeleteDialog"
  | "confirmDelete"
>;

export function CuisinesContent({
  cuisines,
  filteredCuisines,
  search,
  canManage,
  isSaving,
  isDeleting,
  isDialogOpen,
  editingCuisine,
  cuisineToDelete,
  setSearch,
  openEditDialog,
  closeDialog,
  handleFormSubmit,
  openDeleteDialog,
  closeDeleteDialog,
  confirmDelete,
}: CuisinesContentProps) {
  return (
    <>
      <Panel
        title="Cuisine library"
        description={`${cuisines.length} cuisine types configured`}
        toolbar={
          <div className="flex w-full min-w-0 sm:w-80">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search cuisines..."
            />
          </div>
        }
      >
        <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredCuisines.map((cuisine) => (
            <CuisineCard
              key={cuisine.id}
              cuisine={cuisine}
              canManage={canManage}
              isDeleting={isDeleting}
              onEdit={openEditDialog}
              onDelete={openDeleteDialog}
            />
          ))}
        </div>

        {!filteredCuisines.length && (
          <p
            className="px-5 py-10 text-center text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            {cuisines.length
              ? "No cuisines match your search."
              : "No cuisines found. Add your first cuisine to get started."}
          </p>
        )}
      </Panel>

      <p className="mt-3 text-[10px]" style={{ color: "var(--text-muted)" }}>
        Cuisine information is managed directly in Supabase.
      </p>

      {isDialogOpen && canManage && (
        <CuisineFormDialog
          cuisine={editingCuisine}
          isSaving={isSaving}
          onClose={closeDialog}
          onSubmit={handleFormSubmit}
        />
      )}

      {cuisineToDelete && canManage && (
        <DeleteCuisineDialog
          cuisine={cuisineToDelete}
          isDeleting={isDeleting}
          onClose={closeDeleteDialog}
          onConfirm={confirmDelete}
        />
      )}
    </>
  );
}
