"use client";

import { ArrowLeft, MessageSquare } from "lucide-react";

import { SoftBadge } from "@/components/ui/SoftBadge";

import type { ContactMessage } from "../types";
import { ContactMessageActions } from "./ContactMessageActions";
import { ContactMessageInfo } from "./ContactMessageInfo";

type ContactMessageDetailsProps = {
  message: ContactMessage | null;
  onBack: () => void;
  onMarkUnread: (id: number) => void;
  onDelete: (message: ContactMessage) => void;
  isUpdating: boolean;
  isDeleting?: boolean;
  isReadOnly: boolean;
};

export function ContactMessageDetails({
  message,
  onBack,
  onMarkUnread,
  onDelete,
  isUpdating,
  isDeleting = false,
  isReadOnly,
}: ContactMessageDetailsProps) {
  if (!message) {
    return (
      <section
        className="flex min-h-80 flex-col items-center justify-center rounded-xl border p-6 text-center"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <span
          className="mb-3 grid h-12 w-12 place-items-center rounded-full"
          style={{
            background: "var(--accent-soft)",
            color: "var(--accent)",
          }}
        >
          <MessageSquare size={21} />
        </span>

        <h3 className="m-0 text-sm font-bold">Select a message</h3>

        <p
          className="mb-0 mt-2 max-w-55 text-xs leading-5"
          style={{ color: "var(--text-muted)" }}
        >
          Choose a message from your inbox to view its full details.
        </p>
      </section>
    );
  }

  const isUnread = message.status === "unread";

  return (
    <section
      aria-label="Selected contact message details"
      className="overflow-hidden rounded-xl border shadow-(--shadow)"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div
        className="flex items-center justify-between gap-3 border-b p-4"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-2">
          <MessageSquare size={16} style={{ color: "var(--accent)" }} />
          <h3 className="m-0 text-sm font-bold">Message details</h3>
        </div>

        <SoftBadge tone={isUnread ? "orange" : "green"}>
          {isUnread ? "Unread" : "Read"}
        </SoftBadge>
      </div>

      <div className="p-4 pb-0">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-colors xl:hidden"
          style={{
            background: "var(--surface-soft)",
            color: "var(--text-secondary)",
          }}
        >
          <ArrowLeft size={15} />
          Back to Inbox
        </button>
      </div>

      <ContactMessageInfo message={message} />

      <div className="px-4 pb-4">
        <ContactMessageActions
          message={message}
          onMarkUnread={onMarkUnread}
          onDelete={onDelete}
          isUpdating={isUpdating}
          isDeleting={isDeleting}
          isReadOnly={isReadOnly}
        />
      </div>
    </section>
  );
}
