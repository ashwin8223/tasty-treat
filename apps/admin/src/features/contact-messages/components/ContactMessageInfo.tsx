import { CalendarDays, Mail, User } from "lucide-react";

import type { ContactMessage } from "../types";

type ContactMessageInfoProps = {
  message: ContactMessage;
};

export function ContactMessageInfo({ message }: ContactMessageInfoProps) {
  const receivedDate = new Date(message.createdAt);

  const formattedDate = Number.isNaN(receivedDate.getTime())
    ? "Unknown date"
    : receivedDate.toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      });

  return (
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
            <p className="m-0 text-xs font-semibold">{formattedDate}</p>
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
    </div>
  );
}
