import "server-only";

import { supabase } from "@/data/supabase";

const QUOTA_LIMITS =
  process.env.NODE_ENV === "production"
    ? {
        globalDaily: 100,
        customerDaily: 10,
        guestDaily: 5,
        requestsPerMinute: 3,
      }
    : {
        globalDaily: 500,
        customerDaily: 50,
        guestDaily: 50,
        requestsPerMinute: 10,
      };

type ChatbotQuotaIdentity =
  | {
      type: "customer";
      id: string;
    }
  | {
      type: "guest";
      id: string;
    };

type QuotaWindow = {
  scope_key: string;
  window_type: "daily" | "minute";
  window_start: string;
  quota_limit: number;
  retry_after_seconds: number;
  reason: "global_daily" | "identity_daily" | "rate_limit";
};

export type ChatbotQuotaResult =
  | { allowed: true }
  | {
      allowed: false;
      reason: QuotaWindow["reason"];
      retryAfterSeconds: number;
    };

export async function consumeChatbotQuota(
  identity: ChatbotQuotaIdentity,
): Promise<ChatbotQuotaResult> {
  if (!identity.id.trim()) {
    throw new Error("A valid chatbot quota identity is required.");
  }

  const now = new Date();

  const dayStart = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  );

  const minuteStart = new Date(
    Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate(),
      now.getUTCHours(),
      now.getUTCMinutes(),
    ),
  );

  const identityScope =
    identity.type === "customer"
      ? `customer:${identity.id}`
      : `guest:${identity.id}`;

  const identityDailyLimit =
    identity.type === "customer"
      ? QUOTA_LIMITS.customerDaily
      : QUOTA_LIMITS.guestDaily;

  const windows: QuotaWindow[] = [
    {
      scope_key: "global",
      window_type: "daily",
      window_start: dayStart.toISOString(),
      quota_limit: QUOTA_LIMITS.globalDaily,
      retry_after_seconds: Math.ceil(
        (dayStart.getTime() + 86_400_000 - now.getTime()) / 1000,
      ),
      reason: "global_daily",
    },
    {
      scope_key: identityScope,
      window_type: "daily",
      window_start: dayStart.toISOString(),
      quota_limit: identityDailyLimit,
      retry_after_seconds: Math.ceil(
        (dayStart.getTime() + 86_400_000 - now.getTime()) / 1000,
      ),
      reason: "identity_daily",
    },
    {
      scope_key: identityScope,
      window_type: "minute",
      window_start: minuteStart.toISOString(),
      quota_limit: QUOTA_LIMITS.requestsPerMinute,
      retry_after_seconds: Math.ceil(
        (minuteStart.getTime() + 60_000 - now.getTime()) / 1000,
      ),
      reason: "rate_limit",
    },
  ];

  const { data, error } = await supabase.rpc("consume_chatbot_quota", {
    p_windows: windows,
  });

  if (error) {
    console.error("Chatbot quota consumption failed:", error);
    throw new Error("Unable to consume chatbot quota.");
  }

  if (
    typeof data !== "object" ||
    data === null ||
    !("allowed" in data) ||
    typeof data.allowed !== "boolean"
  ) {
    throw new Error("Invalid chatbot quota response.");
  }

  if (data.allowed) {
    return { allowed: true };
  }

  if (
    !("reason" in data) ||
    !("retryAfterSeconds" in data) ||
    (data.reason !== "global_daily" &&
      data.reason !== "identity_daily" &&
      data.reason !== "rate_limit") ||
    typeof data.retryAfterSeconds !== "number"
  ) {
    throw new Error("Invalid chatbot quota response.");
  }

  return {
    allowed: false,
    reason: data.reason,
    retryAfterSeconds: data.retryAfterSeconds,
  };
}
