"use client";

import { CalendarDays, Mail, MessageSquare, Trash2, User } from "lucide-react";
import { SoftBadge } from "../../../components/ui/SoftBadge";
import type { ContactMessage } from "../types";

interface Props {
  message: ContactMessage | null;
  onMarkUnread: (id: number) => void;
  onDelete: (message: ContactMessage) => void;
  isUpdating: boolean;
}

export function ContactMessageDetails({
  message,
  onMarkUnread,
  onDelete,
  isUpdating,
}: Props) {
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

  const receivedDate = new Date(message.createdAt);

  return (
    <section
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

        <SoftBadge tone={message.status === "unread" ? "orange" : "green"}>
          {message.status === "unread" ? "Unread" : "Read"}
        </SoftBadge>
      </div>

      <div className="space-y-5 p-4">
        <div>
          <p
            className="mb-2 text-[10px] font-bold uppercase tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            Subject
          </p>
          <h4 className="m-0 text-base font-bold">{message.subject}</h4>
        </div>

        <div className="grid gap-3">
          <div className="flex items-start gap-3">
            <User
              size={16}
              className="mt-0.5 shrink-0"
              style={{ color: "var(--text-muted)" }}
            />
            <div className="min-w-0">
              <p
                className="mb-1 text-[10px]"
                style={{ color: "var(--text-muted)" }}
              >
                Sender
              </p>
              <p className="m-0 text-xs font-semibold">{message.name}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail
              size={16}
              className="mt-0.5 shrink-0"
              style={{ color: "var(--text-muted)" }}
            />
            <div className="min-w-0">
              <p
                className="mb-1 text-[10px]"
                style={{ color: "var(--text-muted)" }}
              >
                Email address
              </p>
              <a
                href={`mailto:${message.email}`}
                className="break-all text-xs font-semibold hover:underline"
                style={{ color: "var(--accent)" }}
              >
                {message.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CalendarDays
              size={16}
              className="mt-0.5 shrink-0"
              style={{ color: "var(--text-muted)" }}
            />
            <div>
              <p
                className="mb-1 text-[10px]"
                style={{ color: "var(--text-muted)" }}
              >
                Received
              </p>
              <p className="m-0 text-xs font-semibold">
                {Number.isNaN(receivedDate.getTime())
                  ? "Unknown date"
                  : receivedDate.toLocaleString("en-US", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
              </p>
            </div>
          </div>
        </div>

        <div
          className="rounded-lg border p-4"
          style={{
            background: "var(--surface-soft)",
            borderColor: "var(--border)",
          }}
        >
          <p
            className="mb-3 text-[10px] font-bold uppercase tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            Message
          </p>
          <p className="m-0 whitespace-pre-wrap wrap-break-word text-xs leading-6">
            {message.message}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href={`mailto:${message.email}`}
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg px-3 text-xs font-bold text-white"
            style={{ background: "var(--accent)" }}
          >
            <Mail size={15} />
            Reply via email
          </a>

          {message.status === "read" && (
            <button
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-3 text-xs font-semibold disabled:opacity-50"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-secondary)",
              }}
              onClick={() => onMarkUnread(message.id)}
              disabled={isUpdating}
              type="button"
            >
              <Mail size={15} />
              Mark unread
            </button>
          )}

          <button
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-3 text-xs font-semibold"
            style={{
              borderColor: "var(--border)",
              color: "var(--red)",
            }}
            onClick={() => onDelete(message)}
            type="button"
          >
            <Trash2 size={15} />
            Delete
          </button>
        </div>
      </div>
    </section>
  );
}
