import { Globe2, Pencil, Trash2 } from "lucide-react";

import type { Cuisine } from "../apiCuisines";

type CuisineCardProps = {
  cuisine: Cuisine;
  canManage: boolean;
  isDeleting: boolean;
  onEdit: (cuisine: Cuisine) => void;
  onDelete: (cuisine: Cuisine) => void;
};

export function CuisineCard({
  cuisine,
  canManage,
  isDeleting,
  onEdit,
  onDelete,
}: CuisineCardProps) {
  const hasLinkedCategories = cuisine.categoryCount > 0;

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
          <Globe2 size={18} />
        </span>
      </div>

      <h3 className="mb-1 mt-4 text-sm font-bold">
        {cuisine.name || "Unnamed cuisine"}
      </h3>

      <p
        className="m-0 min-h-5 text-[11px] leading-5"
        style={{ color: "var(--text-secondary)" }}
      >
        Cuisine
      </p>

      <div
        className="mt-4 flex items-center justify-between border-t pt-3"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
          {cuisine.categoryCount}{" "}
          {cuisine.categoryCount === 1
            ? "linked category"
            : "linked categories"}
        </span>

        {canManage && (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onEdit(cuisine)}
              className="inline-flex items-center gap-1 text-[10px] font-bold"
              style={{ color: "var(--accent)" }}
              aria-label={`Edit ${cuisine.name ?? "cuisine"}`}
            >
              <Pencil size={12} />
              Edit
            </button>

            <button
              type="button"
              onClick={() => onDelete(cuisine)}
              disabled={hasLinkedCategories || isDeleting}
              title={
                hasLinkedCategories
                  ? "Reassign categories before deleting this cuisine."
                  : "Delete cuisine"
              }
              className="inline-flex items-center gap-1 text-[10px] font-bold disabled:cursor-not-allowed disabled:opacity-40"
              style={{ color: "var(--accent)" }}
              aria-label={`Delete ${cuisine.name ?? "cuisine"}`}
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
