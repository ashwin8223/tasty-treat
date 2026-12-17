import "server-only";

import { createClient } from "@/data/supabase-server";
import { getGuestSessionId } from "./guest-session";

export type ChatbotIdentity =
  | {
      type: "customer";
      id: string;
    }
  | {
      type: "guest";
      id: string;
    };

export async function getChatbotIdentity(): Promise<ChatbotIdentity> {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (!error && user) {
    return {
      type: "customer",
      id: user.id,
    };
  }

  const guestSessionId = await getGuestSessionId();

  return {
    type: "guest",
    id: guestSessionId,
  };
}
