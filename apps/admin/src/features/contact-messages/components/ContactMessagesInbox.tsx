"use client";

import { SearchInput } from "@/components/ui/SearchInput";
import { Select, type SelectOption } from "@/components/ui/Select";

import type { ContactMessage } from "../types";
import { ContactMessageDetails } from "./ContactMessageDetails";
import { ContactMessagesPagination } from "./ContactMessagesPagination";
import {
  ContactMessagesTable,
  type ContactMessageSortKey,
} from "./ContactMessagesTable";

export type ContactMessageStatusFilter = "all" | "unread" | "read";

type ContactMessagesInboxProps = {
  messages: ContactMessage[];
  totalCount: number;
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: ContactMessageStatusFilter;
  onStatusFilterChange: (value: ContactMessageStatusFilter) => void;
  selectedMessage: ContactMessage | null;
  onSelectMessage: (message: ContactMessage) => void;
  onMarkUnread: (id: number) => void;
  onDelete: (message: ContactMessage) => void;
  isUpdating: boolean;
  isDeleting: boolean;
  sortKey: ContactMessageSortKey;
  sortDirection: "asc" | "desc";
  onSort: (key: ContactMessageSortKey) => void;
  page: number;
  pageSize: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

const statusFilterOptions: SelectOption<ContactMessageStatusFilter>[] = [
  { label: "All messages", value: "all" },
  { label: "Unread", value: "unread" },
  { label: "Read", value: "read" },
];

export function ContactMessagesInbox({
  messages,
  totalCount,
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  selectedMessage,
  onSelectMessage,
  onMarkUnread,
  onDelete,
  isUpdating,
  isDeleting,
  sortKey,
  sortDirection,
  onSort,
  page,
  pageSize,
  totalPages,
  onPageChange,
  onPageSizeChange,
}: ContactMessagesInboxProps) {
  return (
    <section
      className="overflow-hidden rounded-xl border shadow-(--shadow)"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div
        className="flex flex-col justify-between gap-3 border-b p-4 sm:flex-row sm:items-center sm:p-5"
        style={{ borderColor: "var(--border)" }}
      >
        <div>
          <h3 className="m-0 text-sm font-bold">Inbox</h3>
          <p
            className="mb-0 mt-1 text-[10px]"
            style={{ color: "var(--text-muted)" }}
          >
            {totalCount} matching messages
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <SearchInput
            value={search}
            onChange={onSearchChange}
            placeholder="Search sender, email or subject..."
          />

          <Select
            value={statusFilter}
            options={statusFilterOptions}
            onChange={onStatusFilterChange}
            ariaLabel="Filter contact messages"
            className="w-full sm:w-40"
          />
        </div>
      </div>

      <div className="grid min-w-0 grid-cols-1 xl:grid-cols-[minmax(0,1.2fr)_minmax(340px,0.8fr)]">
        <div
          className="min-w-0 overflow-x-auto xl:border-r"
          style={{ borderColor: "var(--border)" }}
        >
          <ContactMessagesTable
            messages={messages}
            selectedId={selectedMessage?.id ?? null}
            sortKey={sortKey}
            sortDirection={sortDirection}
            onSort={onSort}
            onSelect={onSelectMessage}
          />
        </div>

        <div className="min-w-0 p-3 sm:p-4">
          <ContactMessageDetails
            message={selectedMessage}
            onMarkUnread={onMarkUnread}
            onDelete={onDelete}
            isUpdating={isUpdating}
            isDeleting={isDeleting}
          />
        </div>
      </div>

      <ContactMessagesPagination
        page={page}
        pageSize={pageSize}
        totalMessages={totalCount}
        totalPages={totalPages}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
      />
    </section>
  );
}
