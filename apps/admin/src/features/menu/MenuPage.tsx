"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import { PageHeading } from "@/components/ui/PageHeading";
import { Panel } from "@/components/ui/Panel";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SearchInput } from "@/components/ui/SearchInput";

import type { MenuItem } from "./apiMenu";
import { DeleteMenuItemDialog } from "./components/DeleteMenuItemDialog";
import { MenuItemFormDialog } from "./components/MenuItemFormDialog";
import { MenuItemsTable } from "./components/MenuItemsTable";
import { MenuStats } from "./components/MenuStats";
import { useDeleteMenuItem } from "./useDeleteMenuItem";
import { useMenuItems } from "./useMenuItems";
import { useUpdateMenuItem } from "./useUpdateMenuItem";

const EMPTY_MENU_ITEMS: MenuItem[] = [];

export function MenuPage() {
  const [search, setSearch] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<MenuItem | null>(null);

  const { data, isLoading, isError, error } = useMenuItems();
  const { update, isPending: isUpdating } = useUpdateMenuItem();
  const { remove, isPending: isDeleting } = useDeleteMenuItem();

  const items = data?.items ?? EMPTY_MENU_ITEMS;
  const categories = data?.categories ?? [];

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
    update({
      id: item.id,
      updates: { isAvailable: item.isAvailable !== true },
    });
  }

  function confirmDelete() {
    if (!itemToDelete || isDeleting) return;

    remove(itemToDelete.id, {
      onSuccess: () => setItemToDelete(null),
    });
  }

  return (
    <div>
      <PageHeading
        title="Menu management"
        description="Manage dishes, pricing and availability across your restaurant menu."
        action={
          <PrimaryButton onClick={openCreateDialog}>
            <Plus size={16} /> Add menu item
          </PrimaryButton>
        }
      />

      <MenuStats totalCount={items.length} availableCount={availableCount} />

      <Panel
        title="All menu items"
        description={`${filteredItems.length} of ${items.length} menu items`}
        toolbar={
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search menu items..."
          />
        }
      >
        {isLoading ? (
          <p
            role="status"
            className="p-10 text-center text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            Loading menu items...
          </p>
        ) : isError ? (
          <p
            role="alert"
            className="px-5 py-10 text-center text-xs"
            style={{ color: "var(--accent)" }}
          >
            {error instanceof Error
              ? error.message
              : "Unable to load menu items. Please try again."}
          </p>
        ) : (
          <MenuItemsTable
            items={filteredItems}
            search={search}
            isUpdating={isUpdating}
            isDeleting={isDeleting}
            onToggleAvailability={toggleAvailability}
            onEdit={openEditDialog}
            onDelete={setItemToDelete}
          />
        )}
      </Panel>

      <p className="mt-3 text-[10px]" style={{ color: "var(--text-muted)" }}>
        Menu information is managed directly in Supabase.
      </p>

      {isDialogOpen && (
        <MenuItemFormDialog
          categories={categories}
          item={editingItem}
          onClose={closeFormDialog}
        />
      )}

      {itemToDelete && (
        <DeleteMenuItemDialog
          item={itemToDelete}
          isPending={isDeleting}
          onClose={() => {
            if (!isDeleting) setItemToDelete(null);
          }}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
}
