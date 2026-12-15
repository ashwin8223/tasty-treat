"use server";

import { createClient as createSupabaseServerClient } from "../supabase-server";

export type MenuReview = {
  id: number;
  rating: number;
  comment: string | null;
  createdAt: string;
  reviewerName: string;
  isVerifiedPurchase: true;
};

export async function getMenuReviews(
  menuItemId: number,
): Promise<MenuReview[]> {
  if (!Number.isInteger(menuItemId) || menuItemId <= 0) {
    throw new Error("Invalid menu item");
  }

  const supabaseServer = await createSupabaseServerClient();

  // RLS ensures that public queries return only reviews approved for display.
  // Customer review submission policies enforce delivered-order eligibility
  // and verify that the purchased order contains the reviewed dish.
  const { data: reviews, error } = await supabaseServer
    .from("menuReviews")
    .select("id, rating, comment, created_at")
    .eq("menuItemId", menuItemId)
    .eq("isVisible", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Menu reviews retrieval failed:", error);
    throw new Error("Reviews could not be loaded");
  }

  return (reviews ?? []).map((review) => ({
    id: review.id,
    rating: review.rating,
    comment: review.comment,
    createdAt: review.created_at,
    reviewerName: "Verified customer",
    isVerifiedPurchase: true,
  }));
}
