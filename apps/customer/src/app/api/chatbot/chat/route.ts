import { NextResponse } from "next/server";

import { generateGeminiResponse } from "@/features/chatbot/api/gemini";
import { consumeChatbotQuota } from "@/features/chatbot/api/chatbot-quota";
import { getChatbotIdentity } from "@/features/chatbot/api/chatbot-identity";
import { getChatbotContext } from "@/features/chatbot/api/chatbot-context";

import type { ChatHistoryMessage } from "@/features/chatbot/types";

const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_MESSAGES = 6;

type ChatRequestBody = {
  message?: unknown;
  history?: unknown;
};

function validateHistory(history: unknown): ChatHistoryMessage[] | null {
  if (history === undefined) {
    return [];
  }

  if (!Array.isArray(history)) {
    return null;
  }

  if (history.length > MAX_HISTORY_MESSAGES) {
    return null;
  }

  const validatedHistory: ChatHistoryMessage[] = [];

  for (const entry of history) {
    if (
      typeof entry !== "object" ||
      entry === null ||
      !("role" in entry) ||
      !("content" in entry)
    ) {
      return null;
    }

    const { role, content } = entry;

    if (
      (role !== "user" && role !== "assistant") ||
      typeof content !== "string" ||
      !content.trim() ||
      content.length > MAX_MESSAGE_LENGTH
    ) {
      return null;
    }

    validatedHistory.push({
      role,
      content: content.trim(),
    });
  }

  return validatedHistory;
}

export async function POST(request: Request) {
  try {
    let body: ChatRequestBody;

    try {
      body = (await request.json()) as ChatRequestBody;
    } catch {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 },
      );
    }

    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!message || message.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: "Message must contain between 1 and 1000 characters." },
        { status: 400 },
      );
    }

    const history = validateHistory(body.history);

    if (!history) {
      return NextResponse.json(
        { error: "Invalid conversation history." },
        { status: 400 },
      );
    }

    const identity = await getChatbotIdentity();
    const quota = await consumeChatbotQuota(identity);

    if (!quota.allowed) {
      return NextResponse.json(
        {
          error: "Chatbot usage limit reached.",
          code: quota.reason,
          retryAfterSeconds: quota.retryAfterSeconds,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(quota.retryAfterSeconds),
          },
        },
      );
    }

    const context = await getChatbotContext();

    const reply = await generateGeminiResponse(message, history, context);

    return NextResponse.json({
      reply,
      source: "gemini",
    });
  } catch (error) {
    console.error("Chatbot conversation API error:", error);

    return NextResponse.json(
      {
        error: "The assistant is temporarily unavailable.",
        code: "CHATBOT_UNAVAILABLE",
      },
      { status: 503 },
    );
  }
}
