"use client";

import { useMemo, useState } from "react";

import { canManageAdminData } from "@/lib/auth/roles";
import { useCurrentUserRole } from "@/features/auth/useCurrentUserRole";

import type { Cuisine } from "./apiCuisines";
import { useCuisines } from "./useCuisines";
import { useCreateCuisine } from "./useCreateCuisine";
import { useUpdateCuisine } from "./useUpdateCuisine";
import { useDeleteCuisine } from "./useDeleteCuisine";

export type CuisineFormValues = {
  name: string;
};

const EMPTY_CUISINES: Cuisine[] = [];

export function useCuisinesPage() {
  const [search, setSearch] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCuisine, setEditingCuisine] = useState<Cuisine | null>(null);
  const [cuisineToDelete, setCuisineToDelete] = useState<Cuisine | null>(null);

  const { data: role } = useCurrentUserRole();
  const { data, isLoading, isError, error } = useCuisines();

  const canManage = role ? canManageAdminData(role) : false;

  const cuisines = data ?? EMPTY_CUISINES;

  const { create, isPending: isCreating } = useCreateCuisine();
  const { update, isPending: isUpdating } = useUpdateCuisine();
  const { remove, isPending: isDeleting } = useDeleteCuisine();

  const isSaving = isCreating || isUpdating;

  const filteredCuisines = useMemo(() => {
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

  function handleFormSubmit(values: CuisineFormValues) {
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

  return {
    cuisines,
    filteredCuisines,
    search,

    canManage,

    isLoading,
    isError,
    error,

    isSaving,
    isDeleting,

    isDialogOpen,
    editingCuisine,
    cuisineToDelete,

    setSearch,

    openCreateDialog,
    openEditDialog,
    closeDialog,
    handleFormSubmit,

    openDeleteDialog,
    closeDeleteDialog,
    confirmDelete,
  };
}
