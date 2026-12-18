"use client";

import { useMemo, useState } from "react";

import type { ContactMessageStatusFilter } from "../components/ContactMessagesInbox";
import type { ContactMessageSortKey } from "../components/ContactMessagesTable";

import type { ContactMessage } from "../types";
import { useContactMessages } from "./useContactMessages";
import { useDeleteContactMessage } from "./useDeleteContactMessage";
import { useUpdateContactMessageStatus } from "./useUpdateContactMessageStatus";

type SortDirection = "asc" | "desc";

const EMPTY_MESSAGES: ContactMessage[] = [];
const DEFAULT_PAGE_SIZE = 10;

export function useContactMessagesPage() {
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

  const messages = messagesQuery.data?.messages ?? EMPTY_MESSAGES;
  const isReadOnly = messagesQuery.data?.access === "read_only";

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

    if (!isReadOnly && message.status === "unread") {
      statusMutation.mutate({
        id: message.id,
        status: "read",
      });
    }
  }

  function closeMessage() {
    setSelectedId(null);
  }

  function markMessageUnread(id: number) {
    if (isReadOnly) return;

    statusMutation.mutate({
      id,
      status: "unread",
    });
  }

  function handleDeleteMessage() {
    if (!messageToDelete || isReadOnly) return;

    deleteMutation.mutate(messageToDelete.id, {
      onSuccess: () => {
        if (selectedId === messageToDelete.id) {
          setSelectedId(null);
        }

        setMessageToDelete(null);
      },
    });
  }

  function refreshMessages() {
    void messagesQuery.refetch();
  }

  return {
    messages,
    unreadCount,
    readCount,

    filteredMessages,
    sortedMessages,
    paginatedMessages,

    totalCount: sortedMessages.length,
    selectedMessage,

    search,
    statusFilter,
    sortKey,
    sortDirection,

    page: currentPage,
    pageSize,
    totalPages,

    messageToDelete,

    isReadOnly,

    isLoading: messagesQuery.isLoading,
    isError: messagesQuery.isError,
    error: messagesQuery.error,
    access: messagesQuery.data?.access,

    isFetching: messagesQuery.isFetching,
    isUpdating: statusMutation.isPending,
    isDeleting: deleteMutation.isPending,

    handleSearchChange,
    handleStatusFilterChange,
    handleSort,
    handlePageSizeChange,

    selectMessage,
    closeMessage,
    markMessageUnread,

    setMessageToDelete,
    handleDeleteMessage,

    refreshMessages,
    refetch: messagesQuery.refetch,

    setPage,
  };
}
