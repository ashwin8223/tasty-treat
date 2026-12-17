import { chatIntents, chatbotLinks } from "../constants";
import type { ChatLink } from "../types";

// Returns true when the message matches at least one pattern in a group.
export function matchesPatterns(query: string, patterns: RegExp[]) {
  return patterns.some((pattern) => pattern.test(query));
}

// Standardizes input so intent matching is insensitive to casing and punctuation.
function normalizeMessage(message: string) {
  return message
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ");
}

export function getBotReply(message: string): string {
  const query = normalizeMessage(message);

  const intent = chatIntents.find(({ patterns }) =>
    patterns.some((pattern) => pattern.test(query)),
  );

  if (intent) return intent.reply;

  // Provides a contextual fallback when the message does not match a supported intent.
  const topicHints: Record<string, string> = {
    menu: "menu and dishes",
    food: "food and menu choices",
    dish: "menu and dish choices",
    vegetarian: "vegetarian food choices",
    order: "placing or managing an order",
    delivery: "delivery details",
    payment: "payments",
    refund: "refunds",
    account: "your account",
    login: "signing in to your account",
    cart: "your cart",
    checkout: "checkout",
    price: "prices and budget",
    reservation: "restaurant reservations",
    booking: "reservation bookings",
    "private dining": "Private Dining reservations",
    "party hall": "Party Hall enquiries",
    event: "event and group dining enquiries",
    contact: "contacting the restaurant",
    location: "the restaurant location",
    hours: "restaurant opening hours",
    feedback: "sharing feedback",
  };

  const topic = Object.entries(topicHints).find(([keyword]) =>
    query.includes(keyword),
  )?.[1];

  return topic
    ? `I understand you're asking about ${topic}. I may not have the exact answer for that yet, but I can help with the available options or guide you to the right page. Could you tell me a little more about what you need?`
    : "I may not have understood that completely, but I'm happy to help. You can ask me about our menu, food choices, ordering, delivery, payments, reservations, events, your account, or your orders. Tell me what you're trying to do and I'll guide you from there.";
}

// Selects navigation links relevant to the visitor's message.
export function getRelevantLinks(message: string): ChatLink[] {
  const query = normalizeMessage(message);

  if (
    /\b(reservation|reservations|booking|book a table|reserve a table|private dining|party hall|banquet hall|event|function hall)\b/.test(
      query,
    )
  ) {
    return [chatbotLinks[5]];
  }

  if (/\b(checkout|payment|pay|purchase)\b/.test(query)) {
    return [chatbotLinks[1], chatbotLinks[2]];
  }

  if (/\b(cart|basket)\b/.test(query)) {
    return [chatbotLinks[0], chatbotLinks[1]];
  }

  if (
    /\b(track|tracking|order status|order history|my orders|previous orders)\b/.test(
      query,
    )
  ) {
    return [chatbotLinks[3]];
  }

  if (
    /\b(contact|support|complaint|refund|feedback|customer service|help desk)\b/.test(
      query,
    )
  ) {
    return [chatbotLinks[4]];
  }

  if (/\b(menu|dish|food|vegetarian|non veg|order)\b/.test(query)) {
    return [chatbotLinks[0], chatbotLinks[1]];
  }

  return [];
}
