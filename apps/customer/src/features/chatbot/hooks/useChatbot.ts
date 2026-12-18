"use client";

import { useEffect, useRef, useState } from "react";

import { chatbotLinks } from "../constants";
import { getBotReply, getRelevantLinks } from "../utils/message-utils";
import {
  getRecommendations,
  isRecommendationQuery,
} from "../utils/recommendation-utils";

import type {
  Message,
  ChatHistoryMessage,
  ChatbotResponseSource,
} from "../types";
import type { MenuItem } from "@/features/menu/types/menu";

const INITIAL_MESSAGE: Message = {
  id: 1,
  role: "assistant",
  content:
    "Hey! Welcome to Tasty Treat 😊 What can I help you with today? I can help you explore our menu, choose dishes, place orders, manage your account, or learn about our reservations and dining experiences.",
};

const MAX_HISTORY_MESSAGES = 6;

// Set to false to test the rule-based chatbot without Gemini.
const USE_AI_CHATBOT = true;

type ChatbotApiResponse = {
  reply: string;
  source: ChatbotResponseSource;
};

function isChatbotApiResponse(data: unknown): data is ChatbotApiResponse {
  return (
    typeof data === "object" &&
    data !== null &&
    "reply" in data &&
    typeof data.reply === "string" &&
    Boolean(data.reply.trim()) &&
    "source" in data &&
    (data.source === "gemini" || data.source === "fallback")
  );
}

export function useChatbot() {
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);

  const replyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current !== null) {
        window.clearTimeout(replyTimeoutRef.current);
      }
    };
  }, []);

  async function getMenuRecommendations(message: string): Promise<MenuItem[]> {
    const response = await fetch("/api/chatbot/menu");

    if (!response.ok) {
      throw new Error("Unable to load menu items.");
    }

    const menuItems: MenuItem[] = await response.json();

    return getRecommendations(menuItems, message);
  }

  function addAssistantMessage(
    content: string,
    options?: {
      source?: ChatbotResponseSource;
      links?: Message["links"];
      items?: Message["items"];
    },
  ) {
    setMessages((current) => [
      ...current,
      {
        id: Date.now(),
        role: "assistant",
        content,
        ...(options?.source ? { source: options.source } : {}),
        ...(options?.links?.length ? { links: options.links } : {}),
        ...(options?.items?.length ? { items: options.items } : {}),
      },
    ]);
  }

  async function sendMessage(message?: string) {
    const text = (message ?? input).trim();

    if (!text || isTyping) return;

    const isRecommendation = isRecommendationQuery(text);

    const conversationHistory: ChatHistoryMessage[] = messages
      .slice(1)
      .slice(-MAX_HISTORY_MESSAGES)
      .map(({ role, content }) => ({
        role,
        content: content.slice(0, 1000),
      }));

    setMessages((current) => [
      ...current,
      {
        id: Date.now(),
        role: "user",
        content: text,
      },
    ]);

    setInput("");
    setIsTyping(true);

    try {
      // Rule-based mode: bypass Gemini and use local intent matching.
      if (!USE_AI_CHATBOT) {
        const reply = getBotReply(text);
        const links = getRelevantLinks(text);

        replyTimeoutRef.current = window.setTimeout(() => {
          addAssistantMessage(reply, {
            source: "fallback",
            links,
          });
          replyTimeoutRef.current = null;
        }, 550);

        return;
      }

      // AI mode: request Gemini and optionally fetch menu recommendations.
      const [chatResponse, recommendations] = await Promise.all([
        fetch("/api/chatbot/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: text,
            history: conversationHistory,
          }),
        }),
        isRecommendation
          ? getMenuRecommendations(text).catch((error: unknown) => {
              console.error("Chatbot recommendation error:", error);
              return [];
            })
          : Promise.resolve([] as MenuItem[]),
      ]);

      if (!chatResponse.ok) {
        throw new Error("Chatbot response unavailable.");
      }

      const data: unknown = await chatResponse.json();

      if (!isChatbotApiResponse(data)) {
        throw new Error("Invalid chatbot response.");
      }

      const relevantLinks = getRelevantLinks(text);

      const links =
        recommendations.length > 0
          ? [
              ...relevantLinks.filter(
                (link) => link.href !== chatbotLinks[0].href,
              ),
              chatbotLinks[0],
            ]
          : relevantLinks;

      addAssistantMessage(data.reply.trim(), {
        source: data.source,
        ...(recommendations.length > 0 ? { items: recommendations } : {}),
        ...(links.length > 0 ? { links } : {}),
      });
    } catch (error) {
      console.error("AI chatbot error:", error);

      if (isRecommendation) {
        try {
          const recommendations = await getMenuRecommendations(text);

          addAssistantMessage(
            recommendations.length > 0
              ? "I found a few options that look like a good match. Have a look — you can add any of them to your cart right here."
              : "I couldn't find a match for all of those preferences in the available menu. You could try a different category or budget, or browse the full menu.",
            {
              source: "fallback",
              ...(recommendations.length > 0 ? { items: recommendations } : {}),
              links: [chatbotLinks[0]],
            },
          );
        } catch (recommendationError) {
          console.error(
            "Chatbot recommendation fallback error:",
            recommendationError,
          );

          addAssistantMessage(
            "Sorry, I couldn't load the menu just now. You can try again in a moment or open the Menu page directly.",
            {
              source: "fallback",
              links: [chatbotLinks[0]],
            },
          );
        }
      } else {
        const reply = getBotReply(text);
        const links = getRelevantLinks(text);

        replyTimeoutRef.current = window.setTimeout(() => {
          addAssistantMessage(reply, {
            source: "fallback",
            links,
          });
          replyTimeoutRef.current = null;
        }, 550);
      }
    } finally {
      setIsTyping(false);
    }
  }

  return {
    input,
    setInput,
    isTyping,
    messages,
    sendMessage,
  };
}
