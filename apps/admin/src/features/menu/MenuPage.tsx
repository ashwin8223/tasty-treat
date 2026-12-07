"use client";

import { useMemo, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { DataTable } from "../../components/ui/DataTable";
import { EmptyRow } from "../../components/ui/EmptyRow";
import { PageHeading } from "../../components/ui/PageHeading";
import { Panel } from "../../components/ui/Panel";
import { PrimaryButton } from "../../components/ui/PrimaryButton";
import { SearchInput } from "../../components/ui/SearchInput";
import { SoftBadge } from "../../components/ui/SoftBadge";
import { TableCell } from "../../components/ui/TableCell";
import type { MenuItem } from "./apiMenu";
import { useMenuItems } from "./useMenuItems";
import { useUpdateMenuItem } from "./useUpdateMenuItem";
import { useDeleteMenuItem } from "./useDeleteMenuItem";
import { MenuItemFormDialog } from "./components/MenuItemFormDialog";
import { DeleteMenuItemDialog } from "./components/DeleteMenuItemDialog";
import { formatCurrency } from "@/lib/utils/formatCurrency";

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

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return items;

    return items.filter((item) =>
      `${item.name ?? ""} ${item.cuisineName ?? ""} ${item.categoryName ?? ""} ${item.id}`
        .toLowerCase()
        .includes(query),
    );
  }, [items, search]);

  const availableCount = items.filter(
    (item) => item.isAvailable === true,
  ).length;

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

      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {[
          { label: "Total items", value: items.length },
          { label: "Available", value: availableCount },
          { label: "Unavailable", value: items.length - availableCount },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="rounded-xl border p-4 shadow-(--shadow)"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <p
              className="m-0 text-[11px] font-semibold"
              style={{ color: "var(--text-secondary)" }}
            >
              {label}
            </p>
            <p className="mb-0 mt-2 text-2xl font-extrabold">{value}</p>
          </div>
        ))}
      </div>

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
            className="p-10 text-center text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            Loading menu items...
          </p>
        ) : isError ? (
          <p
            className="px-5 py-10 text-center text-xs"
            style={{ color: "var(--accent)" }}
          >
            {error instanceof Error
              ? error.message
              : "Unable to load menu items. Please try again."}
          </p>
        ) : (
          <DataTable
            headings={[
              "Item",
              "Cuisine",
              "Category",
              "Price",
              "Availability",
              "Featured",
              "Actions",
            ]}
          >
            {filteredItems.length ? (
              filteredItems.map((item) => (
                <tr key={item.id}>
                  <TableCell>
                    <div className="font-bold">
                      {item.name || "Untitled item"}
                    </div>
                    <div
                      className="mt-1 text-[9px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      ID: {item.id}
                    </div>
                  </TableCell>

                  <TableCell>{item.cuisineName || "—"}</TableCell>
                  <TableCell>{item.categoryName || "Uncategorized"}</TableCell>
                  <TableCell strong>
                    {formatCurrency(item.price ?? 0)}
                  </TableCell>

                  <TableCell>
                    <SoftBadge
                      tone={item.isAvailable === true ? "green" : "orange"}
                    >
                      {item.isAvailable === true ? "Available" : "Unavailable"}
                    </SoftBadge>
                  </TableCell>

                  <TableCell>
                    {item.isFeatured === true ? (
                      <SoftBadge tone="green">Featured</SoftBadge>
                    ) : (
                      <span
                        className="text-[10px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        —
                      </span>
                    )}
                  </TableCell>

                  <TableCell>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <button
                        type="button"
                        onClick={() => toggleAvailability(item)}
                        disabled={isUpdating}
                        className="text-[10px] font-bold disabled:opacity-50"
                        style={{ color: "var(--accent)" }}
                      >
                        Mark{" "}
                        {item.isAvailable === true
                          ? "unavailable"
                          : "available"}
                      </button>

                      <button
                        type="button"
                        onClick={() => openEditDialog(item)}
                        className="inline-flex items-center gap-1 text-[10px] font-bold"
                        style={{ color: "var(--accent)" }}
                        aria-label={`Edit ${item.name ?? "menu item"}`}
                      >
                        <Pencil size={12} /> Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => setItemToDelete(item)}
                        disabled={isDeleting}
                        className="inline-flex items-center gap-1 text-[10px] font-bold disabled:cursor-not-allowed disabled:opacity-40"
                        style={{ color: "var(--accent)" }}
                        aria-label={`Delete ${item.name ?? "menu item"}`}
                      >
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                  </TableCell>
                </tr>
              ))
            ) : (
              <EmptyRow
                colSpan={7}
                message="No menu items match your search."
              />
            )}
          </DataTable>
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
