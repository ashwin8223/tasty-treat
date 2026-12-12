import type { QueryData } from "@supabase/supabase-js";

import { createClient } from "@/data/supabase-client";
import { getCurrentUserRole } from "@/data/apiAuth";
import { getSupabaseMutationError } from "@/lib/utils/supabaseErrors";

import type {
  ContactMessage,
  ContactMessageStatus,
  ContactMessagesResult,
} from "../types";

const PAGE_SIZE = 1000;

function getContactMessagesQuery(
  supabase: ReturnType<typeof createClient>,
  from: number,
  to: number,
) {
  return supabase
    .from("contactMessages")
    .select("id, created_at, name, email, subject, message, status")
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .range(from, to);
}

type ContactMessageRow = QueryData<
  ReturnType<typeof getContactMessagesQuery>
>[number];

export async function getContactMessages(): Promise<ContactMessagesResult> {
  const role = await getCurrentUserRole();

  if (!role) {
    throw new Error("Please sign in again.");
  }

  if (role !== "admin" && role !== "demo_admin") {
    throw new Error("You do not have permission to access contact messages.");
  }

  const supabase = createClient();
  const messages: ContactMessage[] = [];

  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await getContactMessagesQuery(
      supabase,
      from,
      from + PAGE_SIZE - 1,
    );

    if (error) {
      throw new Error(error.message);
    }

    const page: ContactMessageRow[] = data ?? [];

    const mappedMessages: ContactMessage[] = page.map((row) => ({
      id: row.id,
      createdAt: row.created_at,
      name: row.name,
      email: row.email,
      subject: row.subject,
      message: row.message,
      status: row.status === "read" ? "read" : "unread",
    }));

    messages.push(...mappedMessages);

    if (page.length < PAGE_SIZE) {
      break;
    }
  }

  return {
    access: role === "admin" ? "full" : "read_only",
    messages,
  };
}

export async function updateContactMessageStatus({
  id,
  status,
}: {
  id: number;
  status: ContactMessageStatus;
}): Promise<void> {
  const supabase = createClient();

  const { error } = await supabase
    .from("contactMessages")
    .update({ status })
    .eq("id", id)
    .select("id")
    .single();

  if (error) {
    throw getSupabaseMutationError(error, "update", "contact messages");
  }
}

export async function deleteContactMessage(id: number): Promise<void> {
  const supabase = createClient();

  const { error } = await supabase
    .from("contactMessages")
    .delete()
    .eq("id", id)
    .select("id")
    .single();

  if (error) {
    throw getSupabaseMutationError(error, "delete", "contact messages");
  }
}
