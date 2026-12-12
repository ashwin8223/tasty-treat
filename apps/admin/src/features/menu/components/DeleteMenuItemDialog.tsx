"use client";

import { useCallback } from "react";
import { AlertTriangle, LoaderCircle, Trash2 } from "lucide-react";

import { useBackdropClose } from "@/hooks/useBackdropClose";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

import type { MenuItem } from "../api/apiMenu";

type DeleteMenuItemDialogProps = {
  item: MenuItem;
  isPending: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export function DeleteMenuItemDialog({
  item,
  isPending,
  onClose,
  onConfirm,
}: DeleteMenuItemDialogProps) {
  const handleClose = useCallback(() => {
    if (!isPending) {
      onClose();
    }
  }, [isPending, onClose]);

  const handleBackdropMouseDown = useBackdropClose(handleClose, !isPending);

  useEscapeKey(handleClose, !isPending);
  useLockBodyScroll();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onMouseDown={handleBackdropMouseDown}
    >
      <section
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-menu-title"
        aria-describedby="delete-menu-description"
        className="w-full max-w-sm overflow-hidden rounded-xl border shadow-(--shadow)"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div className="p-5">
          <div
            className="mb-4 grid h-11 w-11 place-items-center rounded-xl"
            style={{ background: "var(--accent-soft)", color: "var(--accent)" }}
          >
            <AlertTriangle size={21} />
          </div>

          <h2 id="delete-menu-title" className="m-0 text-sm font-bold">
            Delete menu item?
          </h2>

          <p
            id="delete-menu-description"
            className="mb-0 mt-2 text-xs leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Are you sure you want to delete{" "}
            <span
              className="font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              {item.name || "this menu item"}
            </span>
            ? This action cannot be undone.
          </p>
        </div>

        <div
          className="flex justify-end gap-2 border-t p-4"
          style={{ borderColor: "var(--border)" }}
        >
          <button
            type="button"
            onClick={handleClose}
            disabled={isPending}
            className="h-10 rounded-lg border px-4 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
            }}
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isPending}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
            style={{ background: "var(--accent)" }}
          >
            {isPending ? (
              <>
                <LoaderCircle size={14} className="animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 size={14} />
                Delete menu item
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
}
