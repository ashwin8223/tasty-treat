import { Armchair, Pencil, Trash2 } from "lucide-react";

import { SoftBadge } from "@/components/ui/SoftBadge";

import type { TableRecord } from "../api/apiTables";

type TableCardProps = {
  table: TableRecord;
  tableLabel: string;
  isDeleting: boolean;
  isUpdating: boolean;
  onEdit: (table: TableRecord) => void;
  onDelete: (table: TableRecord) => void;
  onToggleAvailability: (table: TableRecord) => void;
};

export function TableCard({
  table,
  tableLabel,
  isDeleting,
  isUpdating,
  onEdit,
  onDelete,
  onToggleAvailability,
}: TableCardProps) {
  const isAvailable = table.isAvailable === true;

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
          <Armchair size={18} aria-hidden="true" />
        </span>

        <SoftBadge tone={isAvailable ? "green" : "neutral"}>
          {isAvailable ? "Available" : "Unavailable"}
        </SoftBadge>
      </div>

      <h3 className="mb-1 mt-4 text-lg font-extrabold">{tableLabel}</h3>

      <p
        className="m-0 min-h-5 text-[11px]"
        style={{ color: "var(--text-secondary)" }}
      >
        {table.location || "Location not specified"}
      </p>

      <div
        className="mt-4 flex items-center justify-between border-t pt-3"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
          {table.capacity === null
            ? "Capacity not set"
            : `${table.capacity} ${table.capacity === 1 ? "seat" : "seats"}`}
        </span>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onEdit(table)}
            disabled={isUpdating}
            className="inline-flex items-center gap-1 text-[10px] font-bold disabled:cursor-not-allowed disabled:opacity-40"
            style={{ color: "var(--accent)" }}
            aria-label={`Edit ${tableLabel}`}
          >
            <Pencil size={12} aria-hidden="true" />
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete(table)}
            disabled={isDeleting || isUpdating}
            className="inline-flex items-center gap-1 text-[10px] font-bold disabled:cursor-not-allowed disabled:opacity-40"
            style={{ color: "var(--accent)" }}
            aria-label={`Delete ${tableLabel}`}
          >
            <Trash2 size={12} aria-hidden="true" />
            Delete
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onToggleAvailability(table)}
        disabled={isUpdating}
        aria-pressed={isAvailable}
        className="mt-3 w-full rounded-lg border px-3 py-2 text-[10px] font-bold disabled:cursor-not-allowed disabled:opacity-50"
        style={{
          borderColor: "var(--border)",
          color: "var(--accent)",
        }}
      >
        Set {isAvailable ? "unavailable" : "available"}
      </button>
    </article>
  );
}
