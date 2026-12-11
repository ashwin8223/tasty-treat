"use client";

import { PageHeading } from "@/components/ui/PageHeading";

import { ContactMessagesContent } from "./components/ContactMessagesContent";
import { ContactMessagesPageState } from "./components/ContactMessagesPageState";
import { useContactMessagesPage } from "./useContactMessagesPage";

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

  if (contactMessages.access === "restricted") {
    return <ContactMessagesPageState status="restricted" />;
  }

  return (
    <div>
      <PageHeading
        title="Contact messages"
        description="Review customer enquiries and reply directly through email."
      />

      <ContactMessagesContent {...contactMessages} />
    </div>
  );
}
