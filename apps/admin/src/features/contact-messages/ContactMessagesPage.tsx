"use client";

import { useMemo, useState } from "react";
import { Inbox, Mail, MailOpen, MessageSquare } from "lucide-react";
import { PageHeading } from "../../components/ui/PageHeading";
import { SearchInput } from "../../components/ui/SearchInput";
import { ContactMessageDetails } from "./components/ContactMessageDetails";
import { ContactMessagesTable } from "./components/ContactMessagesTable";
import { DeleteContactMessageDialog } from "./components/DeleteContactMessageDialog";
import { useContactMessages } from "./useContactMessages";
import { useDeleteContactMessage } from "./useDeleteContactMessage";
import { useUpdateContactMessageStatus } from "./useUpdateContactMessageStatus";
import type { ContactMessage } from "./types";

const statusOptions = ["All", "Unread", "Read"] as const;
type StatusFilter = (typeof statusOptions)[number];

const EMPTY_MESSAGES: ContactMessage[] = [];

export function ContactMessagesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [messageToDelete, setMessageToDelete] = useState<ContactMessage | null>(
    null,
  );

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
        statusFilter === "All" || message.status === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [messages, search, statusFilter]);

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
    return (
      <div>
        <PageHeading
          title="Contact messages"
          description="Review and manage messages received from your customers."
        />
        <div
          className="rounded-xl border p-8 text-center text-xs"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-muted)",
          }}
        >
          Loading contact messages...
        </div>
      </div>
    );
  }

  if (messagesQuery.isError) {
    return (
      <div>
        <PageHeading
          title="Contact messages"
          description="Review and manage messages received from your customers."
        />
        <div
          className="rounded-xl border p-6 text-center"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <p className="mb-3 text-sm font-semibold">
            Unable to load contact messages
          </p>
          <p
            className="mb-4 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            {messagesQuery.error.message}
          </p>
          <button
            className="rounded-lg px-4 py-2 text-xs font-bold text-white"
            style={{ background: "var(--accent)" }}
            onClick={() => messagesQuery.refetch()}
            type="button"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (messagesQuery.data?.access === "restricted") {
    return (
      <div>
        <PageHeading
          title="Contact messages"
          description="Review and manage messages received from your customers."
        />
        <div
          className="rounded-xl border p-8 text-center"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <Inbox
            size={28}
            className="mx-auto"
            style={{ color: "var(--text-muted)" }}
          />
          <p className="mb-0 mt-3 text-sm font-semibold">Access restricted</p>
          <p
            className="mb-0 mt-1 text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            Contact messages are available to administrators only.
          </p>
        </div>
      </div>
    );
  }

  const summaryCards = [
    { label: "Total messages", value: messages.length, icon: MessageSquare },
    { label: "Unread messages", value: unreadCount, icon: Mail },
    { label: "Read messages", value: readCount, icon: MailOpen },
  ];

  return (
    <div>
      <PageHeading
        title="Contact messages"
        description="Review customer enquiries and reply directly through email."
      />

      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {summaryCards.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-xl border p-4 shadow-(--shadow)"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-center justify-between">
              <span
                className="text-[11px] font-semibold"
                style={{ color: "var(--text-secondary)" }}
              >
                {label}
              </span>
              <Icon size={18} style={{ color: "var(--accent)" }} />
            </div>
            <p className="mb-0 mt-3 text-2xl font-extrabold">{value}</p>
          </div>
        ))}
      </div>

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
              {filteredMessages.length} of {messages.length} messages
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search sender, email or subject..."
            />

            <select
              aria-label="Filter contact messages"
              className="h-10 rounded-lg border px-3 text-xs outline-none"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as StatusFilter)
              }
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status === "All" ? "All messages" : status}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid min-w-0 grid-cols-1 xl:grid-cols-[minmax(0,1.2fr)_minmax(340px,0.8fr)]">
          <div
            className="min-w-0 overflow-x-auto xl:border-r"
            style={{ borderColor: "var(--border)" }}
          >
            <ContactMessagesTable
              messages={filteredMessages}
              selectedId={selectedId}
              onSelect={selectMessage}
            />
          </div>

          <div className="min-w-0 p-3 sm:p-4">
            <ContactMessageDetails
              message={selectedMessage}
              onMarkUnread={(id) =>
                statusMutation.mutate({ id, status: "unread" })
              }
              onDelete={setMessageToDelete}
              isUpdating={statusMutation.isPending}
            />
          </div>
        </div>
      </section>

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
