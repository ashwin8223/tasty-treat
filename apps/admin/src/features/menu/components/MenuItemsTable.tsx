"use client";

import { Pencil, Trash2 } from "lucide-react";

import { DataTable } from "@/components/ui/DataTable";
import { EmptyRow } from "@/components/ui/EmptyRow";
import { SoftBadge } from "@/components/ui/SoftBadge";
import { TableCell } from "@/components/ui/TableCell";
import { formatCurrency } from "@/lib/utils/formatCurrency";

import type { MenuItem } from "../api/apiMenu";

type MenuItemsTableProps = {
  items: MenuItem[];
  search: string;
  isUpdating: boolean;
  isDeleting: boolean;
  isReadOnly: boolean;
  roleVerified: boolean;
  onToggleAvailability: (item: MenuItem) => void;
  onEdit: (item: MenuItem) => void;
  onDelete: (item: MenuItem) => void;
};

export function MenuItemsTable({
  items,
  search,
  isUpdating,
  isDeleting,
  isReadOnly,
  roleVerified,
  onToggleAvailability,
  onEdit,
  onDelete,
}: MenuItemsTableProps) {
  const actionsDisabled = !roleVerified || isReadOnly;

  return (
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
      {items.length ? (
        items.map((item) => (
          <tr key={item.id}>
            <TableCell>
              <div className="font-bold">{item.name || "Untitled item"}</div>
              <div
                className="mt-1 text-[9px]"
                style={{ color: "var(--text-muted)" }}
              >
                ID: {item.id}
              </div>
            </TableCell>

            <TableCell>{item.cuisineName || "—"}</TableCell>
            <TableCell>{item.categoryName || "Uncategorized"}</TableCell>
            <TableCell strong>{formatCurrency(item.price ?? 0)}</TableCell>

            <TableCell>
              <SoftBadge tone={item.isAvailable === true ? "green" : "orange"}>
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
                {isReadOnly && roleVerified ? (
                  <span
                    className="text-[10px] font-semibold"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Read-only in Demo Mode
                  </span>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => onToggleAvailability(item)}
                      disabled={!roleVerified || isUpdating}
                      className="text-[10px] font-bold disabled:cursor-not-allowed disabled:opacity-40"
                      style={{ color: "var(--accent)" }}
                    >
                      Mark{" "}
                      {item.isAvailable === true ? "unavailable" : "available"}
                    </button>

                    <button
                      type="button"
                      onClick={() => onEdit(item)}
                      disabled={actionsDisabled}
                      className="inline-flex items-center gap-1 text-[10px] font-bold disabled:cursor-not-allowed disabled:opacity-40"
                      style={{ color: "var(--accent)" }}
                      aria-label={`Edit ${item.name ?? "menu item"}`}
                    >
                      <Pencil size={12} /> Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(item)}
                      disabled={actionsDisabled || isDeleting}
                      className="inline-flex items-center gap-1 text-[10px] font-bold disabled:cursor-not-allowed disabled:opacity-40"
                      style={{ color: "var(--accent)" }}
                      aria-label={`Delete ${item.name ?? "menu item"}`}
                    >
                      <Trash2 size={12} /> Delete
                    </button>
                  </>
                )}
              </div>
            </TableCell>
          </tr>
        ))
      ) : (
        <EmptyRow
          colSpan={7}
          message={
            search.trim()
              ? "No menu items match your search."
              : "No menu items found."
          }
        />
      )}
    </DataTable>
  );
}
