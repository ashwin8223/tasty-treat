import { Pencil, Tags, Trash2 } from "lucide-react";

import type { Category } from "@/features/categories/apiCategories";
import { SoftBadge } from "@/components/ui/SoftBadge";

type CategoryCardProps = {
  category: Category;
  canManage: boolean;
  isDeleting: boolean;
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
};

export function CategoryCard({
  category,
  canManage,
  isDeleting,
  onEdit,
  onDelete,
}: CategoryCardProps) {
  const isDeleteDisabled = category.itemCount > 0 || isDeleting;

  return (
    <article
      className="rounded-xl border p-4"
      style={{
        borderColor: "var(--border)",
        background: "var(--surface)",
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className="grid h-10 w-10 place-items-center rounded-lg"
          style={{
            background: "var(--accent-soft)",
            color: "var(--accent)",
          }}
        >
          <Tags size={18} />
        </span>

        <SoftBadge tone="green">Category</SoftBadge>
      </div>

      <h3 className="mb-1 mt-4 text-sm font-bold">
        {category.name || "Untitled category"}
      </h3>

      <p
        className="m-0 min-h-5 text-[11px] leading-5"
        style={{ color: "var(--text-secondary)" }}
      >
        {category.cuisineName || "No cuisine assigned"}
      </p>

      <div
        className="mt-4 flex items-center justify-between border-t pt-3"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
          {category.itemCount}{" "}
          {category.itemCount === 1 ? "menu item" : "menu items"}
        </span>

        {canManage && (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onEdit(category)}
              className="inline-flex items-center gap-1 text-[10px] font-bold"
              style={{ color: "var(--accent)" }}
              aria-label={`Edit ${category.name ?? "category"}`}
            >
              <Pencil size={12} />
              Edit
            </button>

            <button
              type="button"
              onClick={() => onDelete(category)}
              disabled={isDeleteDisabled}
              title={
                category.itemCount > 0
                  ? "Reassign menu items before deleting this category."
                  : "Delete category"
              }
              className="inline-flex items-center gap-1 text-[10px] font-bold disabled:cursor-not-allowed disabled:opacity-40"
              style={{ color: "var(--accent)" }}
              aria-label={`Delete ${category.name ?? "category"}`}
            >
              <Trash2 size={12} />
              Delete
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
