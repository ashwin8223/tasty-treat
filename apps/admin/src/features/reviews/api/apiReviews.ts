import type { QueryData } from "@supabase/supabase-js";

import { createClient } from "@/data/supabase-client";
import { getCurrentUserRole } from "@/data/apiAuth";

import { getSupabaseMutationError } from "@/lib/utils/supabaseErrors";

import type {
  AdminReview,
  ReviewRatingDistribution,
  ReviewsOverview,
  ReviewsResult,
} from "../types/review";

const PAGE_SIZE = 1000;

function getReviewsQuery() {
  return createClient()
    .from("menuReviews")
    .select(
      `
      id,
      created_at,
      updated_at,
      orderId,
      menuItemId,
      rating,
      comment,
      isVisible,
      menu!menuReviews_menuItemId_fkey (
        name
      ),
      orders!menuReviews_orderId_fkey (
        orderNumber,
        customerId,
        customers!orders_customerId_fkey (
          fullName,
          email
        )
      )
    `,
    )
    .order("created_at", { ascending: false })
    .order("id", { ascending: false });
}

type ReviewRow = QueryData<ReturnType<typeof getReviewsQuery>>[number];

async function getAllPages<T>(
  fetchPage: (
    from: number,
    to: number,
  ) => PromiseLike<{
    data: T[] | null;
    error: { message: string } | null;
  }>,
): Promise<T[]> {
  const results: T[] = [];

  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await fetchPage(from, from + PAGE_SIZE - 1);

    if (error) {
      throw new Error(error.message);
    }

    const page = data ?? [];

    results.push(...page);

    if (page.length < PAGE_SIZE) {
      break;
    }
  }

  return results;
}

function mapReview(row: ReviewRow): AdminReview {
  return {
    id: row.id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    orderId: row.orderId,
    orderNumber: row.orders?.orderNumber ?? null,
    menuItemId: row.menuItemId,
    menuItemName: row.menu?.name ?? null,
    customerId: row.orders?.customerId ?? null,
    customerName: row.orders?.customers?.fullName ?? null,
    customerEmail: row.orders?.customers?.email ?? null,
    rating: row.rating,
    comment: row.comment,
    isVisible: row.isVisible,
  };
}

function calculateOverview(reviews: AdminReview[]): ReviewsOverview {
  const publishedReviews = reviews.filter((review) => review.isVisible);
  const hiddenReviews = reviews.length - publishedReviews.length;

  const totalPublishedRating = publishedReviews.reduce(
    (total, review) => total + review.rating,
    0,
  );

  const averageRating =
    publishedReviews.length > 0
      ? totalPublishedRating / publishedReviews.length
      : 0;

  const lowRatedReviews = publishedReviews.filter(
    (review) => review.rating <= 2,
  ).length;

  const ratingDistribution: ReviewRatingDistribution[] = (
    [5, 4, 3, 2, 1] as const
  ).map((rating) => {
    const count = publishedReviews.filter(
      (review) => review.rating === rating,
    ).length;

    return {
      rating,
      count,
      percentage:
        publishedReviews.length > 0
          ? (count / publishedReviews.length) * 100
          : 0,
    };
  });

  return {
    totalReviews: reviews.length,
    publishedReviews: publishedReviews.length,
    hiddenReviews,
    averageRating,
    lowRatedReviews,
    ratingDistribution,
  };
}

export async function getReviews(): Promise<ReviewsResult> {
  const role = await getCurrentUserRole();

  if (!role) {
    throw new Error("Please sign in again.");
  }

  if (role !== "admin" && role !== "demo_admin") {
    throw new Error("You do not have permission to access reviews.");
  }

  const rows = await getAllPages((from, to) =>
    getReviewsQuery().range(from, to),
  );

  const reviews = rows.map(mapReview);

  return {
    access: role === "admin" ? "full" : "read_only",
    reviews,
    overview: calculateOverview(reviews),
  };
}
type UpdateReviewVisibilityInput = {
  id: number;
  isVisible: boolean;
};

export async function updateReviewVisibility({
  id,
  isVisible,
}: UpdateReviewVisibilityInput): Promise<void> {
  const supabase = createClient();

  const { error } = await supabase
    .from("menuReviews")
    .update({ isVisible })
    .eq("id", id)
    .select("id")
    .single();

  if (error) {
    throw getSupabaseMutationError(error, "update", "reviews");
  }
}
