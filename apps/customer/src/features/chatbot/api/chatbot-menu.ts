import "server-only";

import { unstable_cache } from "next/cache";
import { supabase } from "@/data/supabase";

export type ChatbotMenuItem = {
  name: string;
  price: number;
  description: string | null;
  ingredients: string | null;
  dietaryType: string | null;
  category: string | null;
  cuisine: string | null;
};

type ChatbotMenuRecord = {
  name: string | null;
  price: number | null;
  description: string | null;
  ingredients: string | null;
  dietaryType: string | null;
  categories: {
    name: string | null;
    cuisines: {
      name: string | null;
    } | null;
  } | null;
};

const getCachedChatbotMenu = unstable_cache(
  async (): Promise<ChatbotMenuItem[]> => {
    const { data, error } = await supabase
      .from("menu")
      .select(
        `
        name,
        price,
        description,
        ingredients,
        dietaryType,
        categories (
          name,
          cuisines (name)
        )
      `,
      )
      .eq("isAvailable", true)
      .order("name");

    if (error) {
      console.error("Chatbot menu retrieval failed:", error);
      throw new Error("Chatbot menu could not be loaded");
    }

    const menuRecords = data as unknown as ChatbotMenuRecord[];

    return menuRecords
      .filter(
        (item): item is ChatbotMenuRecord & { name: string; price: number } =>
          typeof item.name === "string" && typeof item.price === "number",
      )
      .map((item) => ({
        name: item.name,
        price: item.price,
        description: item.description,
        ingredients: item.ingredients,
        dietaryType: item.dietaryType,
        category: item.categories?.name ?? null,
        cuisine: item.categories?.cuisines?.name ?? null,
      }));
  },
  ["chatbot-menu"],
  {
    revalidate: 300,
    tags: ["chatbot-menu"],
  },
);

export async function getChatbotMenu(): Promise<ChatbotMenuItem[]> {
  return getCachedChatbotMenu();
}
