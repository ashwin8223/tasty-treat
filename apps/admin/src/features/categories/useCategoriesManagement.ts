"use client";

import { useState } from "react";

import type { Category, CategoryInput } from "./apiCategories";

import { useCreateCategory } from "./useCreateCategory";
import { useUpdateCategory } from "./useUpdateCategory";
import { useDeleteCategory } from "./useDeleteCategory";

type UseCategoriesManagementOptions = {
  canManage: boolean;
};

export function useCategoriesManagement({
  canManage,
}: UseCategoriesManagementOptions) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(
    null,
  );

  const { create, isPending: isCreating } = useCreateCategory();
  const { update, isPending: isUpdating } = useUpdateCategory();
  const { remove, isPending: isDeleting } = useDeleteCategory();

  const isSaving = isCreating || isUpdating;

  function openCreateDialog() {
    if (!canManage || isSaving) return;

    setEditingCategory(null);
    setIsFormOpen(true);
  }

  function openEditDialog(category: Category) {
    if (!canManage || isSaving) return;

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

  return {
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
  };
}
