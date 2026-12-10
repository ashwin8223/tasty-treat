"use client";

import { Mail, MailOpen } from "lucide-react";

import { DataTable } from "@/components/ui/DataTable";
import { EmptyRow } from "@/components/ui/EmptyRow";
import { SoftBadge } from "@/components/ui/SoftBadge";
import { TableCell } from "@/components/ui/TableCell";

import type { ContactMessage } from "../types";

export type ContactMessageSortKey =
  | "sender"
  | "subject"
  | "received"
  | "status";

type ContactMessagesTableProps = {
  messages: ContactMessage[];
  selectedId: number | null;
  sortKey: ContactMessageSortKey;
  sortDirection: "asc" | "desc";
  onSort: (key: ContactMessageSortKey) => void;
  onSelect: (message: ContactMessage) => void;
};

const headings = [
  { label: "Sender", sortKey: "sender" },
  { label: "Subject", sortKey: "subject" },
  { label: "Received", sortKey: "received" },
  { label: "Status", sortKey: "status" },
];

export function ContactMessagesTable({
  messages,
  selectedId,
  sortKey,
  sortDirection,
  onSort,
  onSelect,
}: ContactMessagesTableProps) {
  return (
    <DataTable
      headings={headings}
      sortKey={sortKey}
      sortDirection={sortDirection}
      onSort={(key) => {
        if (
          key === "sender" ||
          key === "subject" ||
          key === "received" ||
          key === "status"
        ) {
          onSort(key);
        }
      }}
    >
      {messages.length > 0 ? (
        messages.map((message) => {
          const isSelected = message.id === selectedId;
          const isUnread = message.status === "unread";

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
              aria-pressed={isSelected}
              aria-label={`Open message from ${message.name}: ${message.subject}`}
            >
              <TableCell>
                <div className="flex items-start gap-2">
                  {isUnread ? (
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
                      className={`truncate ${isUnread ? "font-bold" : "font-semibold"}`}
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
                  className={`max-w-45 truncate ${isUnread ? "font-bold" : ""}`}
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
                <SoftBadge tone={isUnread ? "orange" : "green"}>
                  {isUnread ? "Unread" : "Read"}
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
