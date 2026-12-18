import type { MenuItem } from "@/features/menu/types/menu";

export type ChatLink = {
  label: string;
  href: string;
};

export type ChatbotResponseSource = "gemini" | "fallback";

export type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
  source?: ChatbotResponseSource;
  links?: ChatLink[];
  items?: MenuItem[];
};

export type ChatIntent = {
  patterns: RegExp[];
  reply: string;
};

export type ChatHistoryMessage = {
  role: "user" | "assistant";
  content: string;
};
