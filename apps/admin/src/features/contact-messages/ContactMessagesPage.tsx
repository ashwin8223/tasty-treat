"use client";

import { Eye } from "lucide-react";

import { PageHeading } from "@/components/ui/PageHeading";

import { ContactMessagesContent } from "./components/ContactMessagesContent";
import { ContactMessagesPageState } from "./components/ContactMessagesPageState";
import { useContactMessagesPage } from "./hooks/useContactMessagesPage";

export function ContactMessagesPage() {
  const contactMessages = useContactMessagesPage();

  if (contactMessages.isLoading) {
    return <ContactMessagesPageState status="loading" />;
  }

  if (contactMessages.isError) {
    return (
      <ContactMessagesPageState
        status="error"
        errorMessage={
          contactMessages.error instanceof Error
            ? contactMessages.error.message
            : "Something went wrong while fetching contact messages."
        }
        onRetry={() => void contactMessages.refetch()}
      />
    );
  }

  return (
    <div>
      <PageHeading
        title="Contact messages"
        description="Review customer enquiries and messages received through your website."
      />

      {contactMessages.isReadOnly && (
        <div
          className="mb-5 flex items-center gap-2 rounded-lg border px-4 py-3 text-xs"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
        >
          <Eye size={15} />
          <span>
            Demo Mode · Contact messages are available in read-only mode.
          </span>
        </div>
      )}

      <ContactMessagesContent {...contactMessages} />
    </div>
  );
}
