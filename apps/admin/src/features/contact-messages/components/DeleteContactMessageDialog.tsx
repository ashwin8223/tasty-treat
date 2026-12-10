"use client";

import { AlertTriangle, Loader2, X } from "lucide-react";

import type { ContactMessage } from "../types";

type DeleteContactMessageDialogProps = {
  message: ContactMessage | null;
  isPending: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export function DeleteContactMessageDialog({
  message,
  isPending,
  onClose,
  onConfirm,
}: DeleteContactMessageDialogProps) {
  if (!message) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
      <section
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-contact-message-title"
        aria-describedby="delete-contact-message-description"
        aria-busy={isPending}
        className="w-full max-w-sm rounded-xl border p-5 shadow-xl"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex items-start justify-between">
          <span
            className="grid h-10 w-10 place-items-center rounded-lg"
            style={{
              background: "var(--red-soft, var(--surface-soft))",
              color: "var(--red)",
            }}
          >
            <AlertTriangle size={19} />
          </span>

          <button
            className="rounded-md p-1 disabled:opacity-50"
            style={{ color: "var(--text-muted)" }}
            onClick={onClose}
            disabled={isPending}
            aria-label="Close dialog"
            type="button"
          >
            <X size={18} />
          </button>
        </div>

        <h3
          id="delete-contact-message-title"
          className="mb-0 mt-4 text-base font-bold"
        >
          Delete contact message?
        </h3>

        <p
          id="delete-contact-message-description"
          className="mb-0 mt-2 text-xs leading-5"
          style={{ color: "var(--text-secondary)" }}
        >
          This will permanently delete the message from{" "}
          <strong>{message.name}</strong>. This action cannot be undone.
        </p>

        <div className="mt-5 flex justify-end gap-2">
          <button
            className="h-10 rounded-lg border px-4 text-xs font-semibold disabled:opacity-50"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
            }}
            onClick={onClose}
            disabled={isPending}
            type="button"
          >
            Cancel
          </button>

          <button
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
            style={{ background: "var(--red)" }}
            onClick={onConfirm}
            disabled={isPending}
            type="button"
          >
            {isPending && <Loader2 size={14} className="animate-spin" />}
            {isPending ? "Deleting..." : "Delete message"}
          </button>
        </div>
      </section>
    </div>
  );
}
