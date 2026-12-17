import "server-only";

import { createClient as createSupabaseServerClient } from "@/data/supabase-server";

export type MenuReviewSummary = {
  averageRating: number;
  reviewCount: number;
};

type MenuReviewAggregate = {
  totalRating: number;
  reviewCount: number;
};

export async function getMenuReviewSummaries(
  menuItemIds: number[],
): Promise<Map<number, MenuReviewSummary>> {
  const summaries = new Map<number, MenuReviewSummary>();

  if (menuItemIds.length === 0) {
    return summaries;
  }

  const supabaseServer = await createSupabaseServerClient();
  const pageSize = 1000;
  let from = 0;

  const reviewAggregates = new Map<number, MenuReviewAggregate>();

  while (true) {
    const { data, error } = await supabaseServer
      .from("menuReviews")
      .select("menuItemId, rating")
      .eq("isVisible", true)
      .in("menuItemId", menuItemIds)
      .range(from, from + pageSize - 1);

    if (error) {
      console.error("Menu review summaries retrieval failed:", error);
      throw new Error("Menu review summaries could not be retrieved");
    }

    for (const review of data) {
      const existing = reviewAggregates.get(review.menuItemId);

      if (existing) {
        existing.totalRating += review.rating;
        existing.reviewCount += 1;
      } else {
        reviewAggregates.set(review.menuItemId, {
          totalRating: review.rating,
          reviewCount: 1,
        });
      }
    }

    if (data.length < pageSize) {
      break;
    }

    from += pageSize;
  }

  for (const [menuItemId, aggregate] of reviewAggregates) {
    summaries.set(menuItemId, {
      averageRating: aggregate.totalRating / aggregate.reviewCount,
      reviewCount: aggregate.reviewCount,
    });
  }

  return summaries;
}
