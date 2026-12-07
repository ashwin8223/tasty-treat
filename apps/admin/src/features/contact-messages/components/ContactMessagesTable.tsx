"use client";

import { Mail, MailOpen } from "lucide-react";
import { DataTable } from "../../../components/ui/DataTable";
import { EmptyRow } from "../../../components/ui/EmptyRow";
import { SoftBadge } from "../../../components/ui/SoftBadge";
import { TableCell } from "../../../components/ui/TableCell";
import type { ContactMessage } from "../types";

interface Props {
  messages: ContactMessage[];
  selectedId: number | null;
  onSelect: (message: ContactMessage) => void;
}

export function ContactMessagesTable({
  messages,
  selectedId,
  onSelect,
}: Props) {
  return (
    <DataTable headings={["Sender", "Subject", "Received", "Status"]}>
      {messages.length > 0 ? (
        messages.map((message) => {
          const isSelected = message.id === selectedId;

          return (
            <tr
              key={message.id}
              className="cursor-pointer transition-colors hover:bg-(--surface-soft)"
              style={{
                background: isSelected ? "var(--accent-soft)" : "transparent",
              }}
              onClick={() => onSelect(message)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelect(message);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open message from ${message.name}: ${message.subject}`}
            >
              <TableCell>
                <div className="flex items-start gap-2">
                  {message.status === "unread" ? (
                    <Mail
                      size={15}
                      className="mt-0.5 shrink-0"
                      style={{ color: "var(--accent)" }}
                    />
                  ) : (
                    <MailOpen
                      size={15}
                      className="mt-0.5 shrink-0"
                      style={{ color: "var(--text-muted)" }}
                    />
                  )}

                  <div className="min-w-0">
                    <div
                      className={`truncate ${message.status === "unread" ? "font-bold" : "font-semibold"}`}
                    >
                      {message.name}
                    </div>
                    <div
                      className="mt-1 max-w-40 truncate text-[10px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {message.email}
                    </div>
                  </div>
                </div>
              </TableCell>

              <TableCell>
                <div
                  className={`max-w-45 truncate ${message.status === "unread" ? "font-bold" : ""}`}
                >
                  {message.subject}
                </div>
                <div
                  className="mt-1 max-w-45 truncate text-[10px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {message.message}
                </div>
              </TableCell>

              <TableCell>
                <span className="whitespace-nowrap">
                  {new Date(message.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </TableCell>

              <TableCell>
                <SoftBadge
                  tone={message.status === "unread" ? "orange" : "green"}
                >
                  {message.status === "unread" ? "Unread" : "Read"}
                </SoftBadge>
              </TableCell>
            </tr>
          );
        })
      ) : (
        <EmptyRow
          colSpan={4}
          message="No contact messages match your search or filter."
        />
      )}
    </DataTable>
  );
}
