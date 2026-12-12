"use client";

import { Mail, Trash2 } from "lucide-react";

import type { ContactMessage } from "../types";

type ContactMessageActionsProps = {
  message: ContactMessage;
  onMarkUnread: (id: number) => void;
  onDelete: (message: ContactMessage) => void;
  isUpdating: boolean;
  isDeleting: boolean;
  isReadOnly: boolean;
};

export function ContactMessageActions({
  message,
  onMarkUnread,
  onDelete,
  isUpdating,
  isDeleting,
  isReadOnly,
}: ContactMessageActionsProps) {
  if (isReadOnly) {
    return (
      <p
        className="mb-0 rounded-lg border px-3 py-2.5 text-center text-[10px]"
        style={{
          background: "var(--surface-soft)",
          borderColor: "var(--border)",
          color: "var(--text-muted)",
        }}
      >
        Demo Mode · Message actions are unavailable.
      </p>
    );
  }

  const isUnread = message.status === "unread";

  return (
    <div className="flex flex-wrap gap-2">
      <a
        href={`mailto:${message.email}`}
        className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg px-3 text-xs font-bold text-white"
        style={{ background: "var(--accent)" }}
      >
        <Mail size={15} />
        Reply via email
      </a>

      {!isUnread && (
        <button
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-3 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50"
          style={{
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
          onClick={() => onMarkUnread(message.id)}
          disabled={isUpdating || isDeleting}
          type="button"
        >
          <Mail size={15} />
          Mark unread
        </button>
      )}

      <button
        className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-3 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50"
        style={{
          borderColor: "var(--border)",
          color: "var(--red)",
        }}
        onClick={() => onDelete(message)}
        disabled={isDeleting || isUpdating}
        type="button"
      >
        <Trash2 size={15} />
        Delete
      </button>
    </div>
  );
}
