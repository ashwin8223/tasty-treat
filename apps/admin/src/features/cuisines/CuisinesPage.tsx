"use client";

import { useMemo, useState } from "react";
import { LoaderCircle, Plus } from "lucide-react";

import { PageHeading } from "@/components/ui/PageHeading";
import { Panel } from "@/components/ui/Panel";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SearchInput } from "@/components/ui/SearchInput";
import { canManageAdminData } from "@/lib/auth/roles";

import { useCurrentUserRole } from "@/features/auth/useCurrentUserRole";

import type { Cuisine } from "./apiCuisines";
import { CuisineCard } from "./components/CuisineCard";
import { CuisineFormDialog } from "./components/CuisineFormDialog";
import { DeleteCuisineDialog } from "./components/DeleteCuisineDialog";
import { useCuisines } from "./useCuisines";
import { useCreateCuisine } from "./useCreateCuisine";
import { useUpdateCuisine } from "./useUpdateCuisine";
import { useDeleteCuisine } from "./useDeleteCuisine";

type CuisineFormValues = {
  name: string;
};

const EMPTY_CUISINES: Cuisine[] = [];

export function CuisinesPage() {
  const [search, setSearch] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCuisine, setEditingCuisine] = useState<Cuisine | null>(null);
  const [cuisineToDelete, setCuisineToDelete] = useState<Cuisine | null>(null);

  const { data: role } = useCurrentUserRole();
  const canManage = role ? canManageAdminData(role) : false;

  const { data, isLoading, isError, error } = useCuisines();

  const cuisines = data ?? EMPTY_CUISINES;

  const { create, isPending: isCreating } = useCreateCuisine();
  const { update, isPending: isUpdating } = useUpdateCuisine();
  const { remove, isPending: isDeleting } = useDeleteCuisine();

  const isSaving = isCreating || isUpdating;

  const filtered = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) return cuisines;

    return cuisines.filter((cuisine) =>
      (cuisine.name ?? "").toLowerCase().includes(searchValue),
    );
  }, [cuisines, search]);

  function openCreateDialog() {
    if (!canManage) return;

    setEditingCuisine(null);
    setIsDialogOpen(true);
  }

  function openEditDialog(cuisine: Cuisine) {
    if (!canManage) return;

    setEditingCuisine(cuisine);
    setIsDialogOpen(true);
  }

  function closeDialog() {
    if (isSaving) return;

    setIsDialogOpen(false);
    setEditingCuisine(null);
  }

  function onSubmit(values: CuisineFormValues) {
    if (!canManage || isSaving) return;

    const payload = {
      name: values.name.trim(),
    };

    if (editingCuisine) {
      update(
        {
          id: editingCuisine.id,
          ...payload,
        },
        {
          onSuccess: () => {
            setIsDialogOpen(false);
            setEditingCuisine(null);
          },
        },
      );

      return;
    }

    create(payload, {
      onSuccess: () => {
        setIsDialogOpen(false);
      },
    });
  }

  function openDeleteDialog(cuisine: Cuisine) {
    if (!canManage || cuisine.categoryCount > 0 || isDeleting) return;

    setCuisineToDelete(cuisine);
  }

  function closeDeleteDialog() {
    if (isDeleting) return;

    setCuisineToDelete(null);
  }

  function confirmDelete() {
    if (!canManage || !cuisineToDelete || isDeleting) return;

    remove(cuisineToDelete.id, {
      onSuccess: () => {
        setCuisineToDelete(null);
      },
    });
  }

  return (
    <div>
      <PageHeading
        title="Cuisine management"
        description="Maintain cuisine labels used to organize and describe your menu."
        action={
          canManage ? (
            <PrimaryButton onClick={openCreateDialog}>
              <Plus size={16} /> Add cuisine
            </PrimaryButton>
          ) : undefined
        }
      />

      <Panel
        title="Cuisine library"
        description={`${cuisines.length} cuisine types configured`}
        toolbar={
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search cuisines..."
          />
        }
      >
        {isLoading ? (
          <div
            className="flex items-center justify-center gap-2 p-10 text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            <LoaderCircle size={16} className="animate-spin" />
            Loading cuisines...
          </div>
        ) : isError ? (
          <p
            className="px-5 py-10 text-center text-xs"
            style={{ color: "var(--accent)" }}
          >
            {error instanceof Error
              ? error.message
              : "Unable to load cuisines. Please try again."}
          </p>
        ) : (
          <>
            <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((cuisine) => (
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

            {!filtered.length && (
              <p
                className="px-5 py-10 text-center text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                {cuisines.length
                  ? "No cuisines match your search."
                  : "No cuisines found. Add your first cuisine to get started."}
              </p>
            )}
          </>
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
          onSubmit={onSubmit}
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
    </div>
  );
}
