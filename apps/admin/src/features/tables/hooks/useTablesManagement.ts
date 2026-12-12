"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import type { SubmitHandler } from "react-hook-form";
import type { TableRecord } from "../api/apiTables";
import type { TableFormValues } from "../types";

import { useCreateTable } from "./useCreateTable";
import { useUpdateTable } from "./useUpdateTable";
import { useDeleteTable } from "./useDeleteTable";

const EMPTY_FORM: TableFormValues = {
  tableNumber: "",
  capacity: "",
  location: "Regular Dining",
  isAvailable: true,
};

type UseTablesManagementOptions = {
  onMutationSuccess?: () => void;
};

export function useTablesManagement({
  onMutationSuccess,
}: UseTablesManagementOptions = {}) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTable, setEditingTable] = useState<TableRecord | null>(null);
  const [tableToDelete, setTableToDelete] = useState<TableRecord | null>(null);

  const { create, isPending: isCreating } = useCreateTable();
  const { update, isPending: isUpdating } = useUpdateTable();
  const { remove, isPending: isDeleting } = useDeleteTable();

  const isSaving = isCreating || isUpdating;

  const {
    register,
    control,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TableFormValues>({
    defaultValues: EMPTY_FORM,
  });

  function openCreateDialog() {
    if (isSaving) return;

    setEditingTable(null);
    reset(EMPTY_FORM);
    setIsDialogOpen(true);
  }

  function openEditDialog(table: TableRecord) {
    if (isSaving) return;

    setEditingTable(table);

    reset({
      tableNumber: table.tableNumber?.toString() ?? "",
      capacity: table.capacity?.toString() ?? "",
      location: table.location ?? "Regular Dining",
      isAvailable: table.isAvailable === true,
    });

    setIsDialogOpen(true);
  }

  function closeDialog() {
    if (isSaving) return;

    setIsDialogOpen(false);
    setEditingTable(null);
    reset(EMPTY_FORM);
  }

  const onSubmit: SubmitHandler<TableFormValues> = (values) => {
    const payload = {
      tableNumber: Number(values.tableNumber),
      capacity: Number(values.capacity),
      location: values.location.trim() || "Regular Dining",
      isAvailable: values.isAvailable,
    };

    if (editingTable) {
      update(
        {
          id: editingTable.id,
          updates: payload,
        },
        {
          onSuccess: () => {
            setIsDialogOpen(false);
            setEditingTable(null);
            reset(EMPTY_FORM);
            onMutationSuccess?.();
          },
        },
      );

      return;
    }

    create(payload, {
      onSuccess: () => {
        setIsDialogOpen(false);
        reset(EMPTY_FORM);
        onMutationSuccess?.();
      },
    });
  };

  function toggleAvailability(table: TableRecord) {
    update({
      id: table.id,
      updates: {
        isAvailable: table.isAvailable !== true,
      },
    });
  }

  function openDeleteDialog(table: TableRecord) {
    if (isDeleting) return;

    setTableToDelete(table);
  }

  function closeDeleteDialog() {
    if (isDeleting) return;

    setTableToDelete(null);
  }

  function confirmDelete() {
    if (!tableToDelete || isDeleting) return;

    remove(tableToDelete.id, {
      onSuccess: () => {
        setTableToDelete(null);
        onMutationSuccess?.();
      },
    });
  }

  return {
    isDialogOpen,
    editingTable,
    tableToDelete,
    isSaving,
    isUpdating,
    isDeleting,
    register,
    control,
    setValue,
    handleSubmit,
    errors,
    onSubmit,
    openCreateDialog,
    openEditDialog,
    closeDialog,
    toggleAvailability,
    openDeleteDialog,
    closeDeleteDialog,
    confirmDelete,
  };
}
