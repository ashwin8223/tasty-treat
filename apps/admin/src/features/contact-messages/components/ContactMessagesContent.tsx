"use client";

import { ContactMessagesInbox } from "./ContactMessagesInbox";
import { ContactMessagesSummary } from "./ContactMessagesSummary";
import { DeleteContactMessageDialog } from "./DeleteContactMessageDialog";

import type { useContactMessagesPage } from "../hooks/useContactMessagesPage";

type ContactMessagesContentProps = Pick<
  ReturnType<typeof useContactMessagesPage>,
  | "messages"
  | "unreadCount"
  | "readCount"
  | "paginatedMessages"
  | "totalCount"
  | "selectedMessage"
  | "search"
  | "statusFilter"
  | "sortKey"
  | "sortDirection"
  | "page"
  | "pageSize"
  | "totalPages"
  | "messageToDelete"
  | "isFetching"
  | "isUpdating"
  | "isDeleting"
  | "isReadOnly"
  | "handleSearchChange"
  | "handleStatusFilterChange"
  | "handleSort"
  | "handlePageSizeChange"
  | "selectMessage"
  | "closeMessage"
  | "markMessageUnread"
  | "setMessageToDelete"
  | "handleDeleteMessage"
  | "refreshMessages"
  | "setPage"
>;

export function ContactMessagesContent({
  messages,
  unreadCount,
  readCount,
  paginatedMessages,
  totalCount,
  selectedMessage,
  search,
  statusFilter,
  sortKey,
  sortDirection,
  page,
  pageSize,
  totalPages,
  messageToDelete,
  isFetching,
  isUpdating,
  isDeleting,
  isReadOnly,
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
  setPage,
}: ContactMessagesContentProps) {
  return (
    <>
      <ContactMessagesSummary
        totalCount={messages.length}
        unreadCount={unreadCount}
        readCount={readCount}
      />

      <ContactMessagesInbox
        messages={paginatedMessages}
        totalCount={totalCount}
        search={search}
        onSearchChange={handleSearchChange}
        statusFilter={statusFilter}
        onStatusFilterChange={handleStatusFilterChange}
        selectedMessage={selectedMessage}
        onSelectMessage={selectMessage}
        onBack={closeMessage}
        onMarkUnread={markMessageUnread}
        onDelete={setMessageToDelete}
        isUpdating={isUpdating}
        isDeleting={isDeleting}
        isReadOnly={isReadOnly}
        sortKey={sortKey}
        sortDirection={sortDirection}
        onSort={handleSort}
        page={page}
        pageSize={pageSize}
        totalPages={totalPages}
        onPageChange={setPage}
        onPageSizeChange={handlePageSizeChange}
        isFetching={isFetching}
        onRefresh={refreshMessages}
      />

      <p className="mt-3 text-[10px]" style={{ color: "var(--text-muted)" }}>
        Messages are submitted through the public contact form. Replies are
        handled manually through your email application.
      </p>

      {!isReadOnly && (
        <DeleteContactMessageDialog
          message={messageToDelete}
          isPending={isDeleting}
          onClose={() => setMessageToDelete(null)}
          onConfirm={handleDeleteMessage}
        />
      )}
    </>
  );
}
