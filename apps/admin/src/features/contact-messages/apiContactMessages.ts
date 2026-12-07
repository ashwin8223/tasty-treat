import { createClient } from "../../data/supabase-client";
import type {
  ContactMessage,
  ContactMessageStatus,
  ContactMessagesResult,
} from "./types";

interface ContactMessageRow {
  id: number;
  created_at: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
}

export async function getContactMessages(): Promise<ContactMessagesResult> {
  const supabase = createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("Please sign in again.");
  }

  const { data: roleData, error: roleError } = await supabase
    .from("userRoles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (roleError) throw new Error(roleError.message);

  if (roleData?.role === "demo_admin") {
    return { access: "restricted", messages: [] };
  }

  if (roleData?.role !== "admin") {
    throw new Error("You do not have permission to access contact messages.");
  }

  const { data, error } = await supabase
    .from("contactMessages")
    .select("id, created_at, name, email, subject, message, status")
    .order("created_at", { ascending: false })
    .range(0, 4999);

  if (error) throw new Error(error.message);

  const messages: ContactMessage[] = ((data ?? []) as ContactMessageRow[]).map(
    (row) => ({
      id: row.id,
      createdAt: row.created_at,
      name: row.name,
      email: row.email,
      subject: row.subject,
      message: row.message,
      status: row.status === "read" ? "read" : "unread",
    }),
  );

  return { access: "full", messages };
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

  if (error) throw new Error(error.message);
}

export async function deleteContactMessage(id: number): Promise<void> {
  const supabase = createClient();

  const { error } = await supabase
    .from("contactMessages")
    .delete()
    .eq("id", id)
    .select("id")
    .single();

  if (error) throw new Error(error.message);
}
