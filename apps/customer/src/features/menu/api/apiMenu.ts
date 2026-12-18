import "server-only";

import { createClient as createSupabaseServerClient } from "@/data/supabase-server";
import { supabase } from "@/data/supabase";

import {
  getMenuReviewSummaries,
  type MenuReviewSummary,
} from "@/features/menu/api/apiMenuReviews";
import type { MenuItem } from "@/features/menu/types/menu";

type MenuItemRecord = Omit<
  MenuItem,
  "averageRating" | "reviewCount" | "popularity"
>;

type MenuPopularityRecord = {
  menuItemId: number | null;
  quantity: number | null;
};

async function getMenuPopularitySummaries(
  menuItemIds: number[],
): Promise<Map<number, number>> {
  const popularitySummaries = new Map<number, number>();

  if (menuItemIds.length === 0) {
    return popularitySummaries;
  }

  const pageSize = 1000;
  let from = 0;

  try {
    while (true) {
      const { data, error } = await supabase
        .from("orderItems")
        .select("menuItemId, quantity, orders!inner(status)")
        .eq("orders.status", "delivered")
        .in("menuItemId", menuItemIds)
        .range(from, from + pageSize - 1);

      if (error) {
        throw error;
      }

      const orderItems = data as MenuPopularityRecord[];

      for (const orderItem of orderItems) {
        if (orderItem.menuItemId === null || orderItem.quantity === null) {
          continue;
        }

        const existingQuantity =
          popularitySummaries.get(orderItem.menuItemId) ?? 0;

        popularitySummaries.set(
          orderItem.menuItemId,
          existingQuantity + orderItem.quantity,
        );
      }

      if (orderItems.length < pageSize) {
        break;
      }

      from += pageSize;
    }
  } catch (error) {
    console.error("Menu popularity retrieval failed:", error);
  }

  return popularitySummaries;
}

async function attachMenuSummaries(
  menuItems: MenuItemRecord[],
): Promise<MenuItem[]> {
  const menuItemIds = menuItems.map((item) => item.id);

  const [reviewSummaries, popularitySummaries]: [
    Map<number, MenuReviewSummary>,
    Map<number, number>,
  ] = await Promise.all([
    getMenuReviewSummaries(menuItemIds),
    getMenuPopularitySummaries(menuItemIds),
  ]);

  return menuItems.map((item) => ({
    ...item,
    averageRating: reviewSummaries.get(item.id)?.averageRating ?? 0,
    reviewCount: reviewSummaries.get(item.id)?.reviewCount ?? 0,
    popularity: popularitySummaries.get(item.id) ?? 0,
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
      created_at,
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

  return attachMenuSummaries(data as unknown as MenuItemRecord[]);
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
      created_at,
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

  return attachMenuSummaries(data as unknown as MenuItemRecord[]);
}
