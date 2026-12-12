"use client";

import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import { getCurrentUserRole } from "@/data/apiAuth";

import type { MenuItem } from "../api/apiMenu";
import { useDeleteMenuItem } from "./useDeleteMenuItem";
import { useMenuItems } from "./useMenuItems";
import { useUpdateMenuItem } from "./useUpdateMenuItem";

const EMPTY_MENU_ITEMS: MenuItem[] = [];
const DEFAULT_PAGE_SIZE = 10;

export function useMenuPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<MenuItem | null>(null);

  const [isReadOnly, setIsReadOnly] = useState(true);
  const [roleVerified, setRoleVerified] = useState(false);

  const menuQuery = useMenuItems();
  const updateMutation = useUpdateMenuItem();
  const deleteMutation = useDeleteMenuItem();

  const items = menuQuery.data?.items ?? EMPTY_MENU_ITEMS;
  const categories = menuQuery.data?.categories ?? [];

  useEffect(() => {
    let isMounted = true;

    async function verifyRole() {
      try {
        const role = await getCurrentUserRole();

        if (isMounted) {
          setIsReadOnly(role !== "admin");
          setRoleVerified(true);
        }
      } catch {
        if (isMounted) {
          setIsReadOnly(true);
          setRoleVerified(true);
        }
      }
    }

    void verifyRole();

    return () => {
      isMounted = false;
    };
  }, []);

  const { filteredItems, availableCount } = useMemo(() => {
    const query = search.trim().toLowerCase();

    return {
      filteredItems: query
        ? items.filter((item) =>
            `${item.name ?? ""} ${item.cuisineName ?? ""} ${item.categoryName ?? ""} ${item.id}`
              .toLowerCase()
              .includes(query),
          )
        : items,

      availableCount: items.filter((item) => item.isAvailable === true).length,
    };
  }, [items, search]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));

  const currentPage = Math.min(page, totalPages);

  const paginatedItems = useMemo(
    () =>
      filteredItems.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [filteredItems, currentPage, pageSize],
  );

  function openCreateDialog() {
    setEditingItem(null);
    setIsDialogOpen(true);
  }

  function openEditDialog(item: MenuItem) {
    setEditingItem(item);
    setIsDialogOpen(true);
  }

  function closeFormDialog() {
    setIsDialogOpen(false);
    setEditingItem(null);
  }

  function toggleAvailability(item: MenuItem) {
    if (!roleVerified) {
      toast.error(
        "Your access permissions are still being verified. Please try again.",
      );
      return;
    }

    if (isReadOnly) {
      toast.error(
        "Demo Mode is read-only. You cannot change menu item availability.",
      );
      return;
    }

    updateMutation.update({
      id: item.id,
      updates: {
        isAvailable: item.isAvailable !== true,
      },
    });
  }

  function confirmDelete() {
    if (!itemToDelete || deleteMutation.isPending) return;

    deleteMutation.remove(itemToDelete.id, {
      onSuccess: () => setItemToDelete(null),
    });
  }

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handlePageSizeChange(size: number) {
    setPageSize(size);
    setPage(1);
  }

  return {
    items,
    categories,

    filteredItems,
    availableCount,
    paginatedItems,

    search,
    currentPage,
    pageSize,
    totalPages,

    isDialogOpen,
    editingItem,
    itemToDelete,

    isLoading: menuQuery.isLoading,
    isError: menuQuery.isError,
    error: menuQuery.error,

    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,

    isReadOnly,
    roleVerified,

    handleSearchChange,
    handlePageSizeChange,

    openCreateDialog,
    openEditDialog,
    closeFormDialog,

    toggleAvailability,
    confirmDelete,

    setItemToDelete,
    setPage,
  };
}
