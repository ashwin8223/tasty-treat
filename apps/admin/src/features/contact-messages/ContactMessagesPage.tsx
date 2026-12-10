"use client";

import { useMemo, useState } from "react";

import { PageHeading } from "@/components/ui/PageHeading";

import { ContactMessagesInbox } from "./components/ContactMessagesInbox";
import type { ContactMessageStatusFilter } from "./components/ContactMessagesInbox";
import { ContactMessagesPageState } from "./components/ContactMessagesPageState";
import { ContactMessagesSummary } from "./components/ContactMessagesSummary";
import type { ContactMessageSortKey } from "./components/ContactMessagesTable";
import { DeleteContactMessageDialog } from "./components/DeleteContactMessageDialog";
import { useContactMessages } from "./useContactMessages";
import { useDeleteContactMessage } from "./useDeleteContactMessage";
import { useUpdateContactMessageStatus } from "./useUpdateContactMessageStatus";

import type { ContactMessage } from "./types";

type SortDirection = "asc" | "desc";

const EMPTY_MESSAGES: ContactMessage[] = [];
const DEFAULT_PAGE_SIZE = 10;

export function ContactMessagesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<ContactMessageStatusFilter>("all");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [messageToDelete, setMessageToDelete] = useState<ContactMessage | null>(
    null,
  );

  const [sortKey, setSortKey] = useState<ContactMessageSortKey>("received");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const messagesQuery = useContactMessages();
  const statusMutation = useUpdateContactMessageStatus();
  const deleteMutation = useDeleteContactMessage();

  const messages =
    messagesQuery.data?.access === "full"
      ? messagesQuery.data.messages
      : EMPTY_MESSAGES;

  const selectedMessage =
    messages.find((message) => message.id === selectedId) ?? null;

  const unreadCount = messages.filter(
    (message) => message.status === "unread",
  ).length;

  const readCount = messages.length - unreadCount;

  const filteredMessages = useMemo(() => {
    const query = search.trim().toLowerCase();

    return messages.filter((message) => {
      const matchesSearch =
        `${message.name} ${message.email} ${message.subject}`
          .toLowerCase()
          .includes(query);

      const matchesStatus =
        statusFilter === "all" || message.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [messages, search, statusFilter]);

  const sortedMessages = useMemo(() => {
    return [...filteredMessages].sort((first, second) => {
      let comparison = 0;

      switch (sortKey) {
        case "sender":
          comparison = first.name.localeCompare(second.name);
          break;

        case "subject":
          comparison = first.subject.localeCompare(second.subject);
          break;

        case "received":
          comparison =
            new Date(first.createdAt).getTime() -
            new Date(second.createdAt).getTime();
          break;

        case "status":
          comparison = first.status.localeCompare(second.status);
          break;
      }

      if (comparison === 0) {
        comparison = first.id - second.id;
      }

      return sortDirection === "asc" ? comparison : -comparison;
    });
  }, [filteredMessages, sortKey, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(sortedMessages.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginatedMessages = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;

    return sortedMessages.slice(startIndex, startIndex + pageSize);
  }, [sortedMessages, currentPage, pageSize]);

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleStatusFilterChange(value: ContactMessageStatusFilter) {
    setStatusFilter(value);
    setPage(1);
  }

  function handleSort(key: ContactMessageSortKey) {
    if (sortKey === key) {
      setSortDirection((direction) => (direction === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }

    setPage(1);
  }

  function handlePageSizeChange(size: number) {
    setPageSize(size);
    setPage(1);
  }

  function selectMessage(message: ContactMessage) {
    setSelectedId(message.id);

    if (message.status === "unread") {
      statusMutation.mutate({
        id: message.id,
        status: "read",
      });
    }
  }

  function deleteMessage() {
    if (!messageToDelete) return;

    deleteMutation.mutate(messageToDelete.id, {
      onSuccess: () => {
        if (selectedId === messageToDelete.id) {
          setSelectedId(null);
        }

        setMessageToDelete(null);
      },
    });
  }

  if (messagesQuery.isLoading) {
    return <ContactMessagesPageState status="loading" />;
  }

  if (messagesQuery.isError) {
    return (
      <ContactMessagesPageState
        status="error"
        errorMessage={messagesQuery.error.message}
        onRetry={() => void messagesQuery.refetch()}
      />
    );
  }

  if (messagesQuery.data?.access === "restricted") {
    return <ContactMessagesPageState status="restricted" />;
  }

  return (
    <div>
      <PageHeading
        title="Contact messages"
        description="Review customer enquiries and reply directly through email."
      />

      <ContactMessagesSummary
        totalCount={messages.length}
        unreadCount={unreadCount}
        readCount={readCount}
      />

      <ContactMessagesInbox
        messages={paginatedMessages}
        totalCount={sortedMessages.length}
        search={search}
        onSearchChange={handleSearchChange}
        statusFilter={statusFilter}
        onStatusFilterChange={handleStatusFilterChange}
        selectedMessage={selectedMessage}
        onSelectMessage={selectMessage}
        onMarkUnread={(id) => statusMutation.mutate({ id, status: "unread" })}
        onDelete={setMessageToDelete}
        isUpdating={statusMutation.isPending}
        isDeleting={deleteMutation.isPending}
        sortKey={sortKey}
        sortDirection={sortDirection}
        onSort={handleSort}
        page={currentPage}
        pageSize={pageSize}
        totalPages={totalPages}
        onPageChange={setPage}
        onPageSizeChange={handlePageSizeChange}
      />

      <p className="mt-3 text-[10px]" style={{ color: "var(--text-muted)" }}>
        Messages are submitted through the public contact form. Replies are
        handled manually through your email application.
      </p>

      <DeleteContactMessageDialog
        message={messageToDelete}
        isPending={deleteMutation.isPending}
        onClose={() => setMessageToDelete(null)}
        onConfirm={deleteMessage}
      />
    </div>
  );
}
