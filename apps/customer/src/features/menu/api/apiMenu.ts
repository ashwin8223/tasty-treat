import "server-only";

import { createClient as createSupabaseServerClient } from "@/data/supabase-server";

import {
  getMenuReviewSummaries,
  type MenuReviewSummary,
} from "@/features/menu/api/apiMenuReviews";
import type { MenuItem } from "@/features/menu/types/menu";

type MenuItemRecord = Omit<MenuItem, "averageRating" | "reviewCount">;

async function attachMenuReviewSummaries(
  menuItems: MenuItemRecord[],
): Promise<MenuItem[]> {
  const menuItemIds = menuItems.map((item) => item.id);

  const reviewSummaries: Map<number, MenuReviewSummary> =
    await getMenuReviewSummaries(menuItemIds);

  return menuItems.map((item) => ({
    ...item,
    averageRating: reviewSummaries.get(item.id)?.averageRating ?? 0,
    reviewCount: reviewSummaries.get(item.id)?.reviewCount ?? 0,
  }));
}

export async function getMenuItems(): Promise<MenuItem[]> {
  const supabaseServer = await createSupabaseServerClient();

  const { data, error } = await supabaseServer
    .from("menu")
    .select(
      `
      id,
      name,
      price,
      ingredients,
      description,
      image,
      dietaryType,
      isFeatured,
      isAvailable,
      categories (
        name,
        cuisines (name)
      )
    `,
    )
    .order("name");

  if (error) {
    console.error("Menu items retrieval failed:", error);
    throw new Error("Menu items could not be loaded");
  }

  return attachMenuReviewSummaries(data as unknown as MenuItemRecord[]);
}

export async function getFeaturedMenuItems(): Promise<MenuItem[]> {
  const supabaseServer = await createSupabaseServerClient();

  const { data, error } = await supabaseServer
    .from("menu")
    .select(
      `
      id,
      name,
      price,
      ingredients,
      description,
      image,
      dietaryType,
      isFeatured,
      isAvailable,
      categories (
        name,
        cuisines (name)
      )
    `,
    )
    .eq("isFeatured", true)
    .order("name")
    .limit(4);

  if (error) {
    console.error("Featured menu items retrieval failed:", error);
    throw new Error("Featured menu items could not be loaded");
  }

  return attachMenuReviewSummaries(data as unknown as MenuItemRecord[]);
}
