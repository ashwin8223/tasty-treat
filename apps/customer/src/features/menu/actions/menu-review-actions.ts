"use server";

import { createClient as createSupabaseServerClient } from "@/data/supabase-server";

export type MenuReview = {
  id: number;
  rating: number;
  comment: string | null;
  createdAt: string;
  reviewerName: string;
  isVerifiedPurchase: true;
};

export type ReviewableOrder = {
  id: number;
  orderNumber: string;
  createdAt: string;
};

export type ReviewSubmissionInput = {
  orderId: number;
  menuItemId: number;
  rating: number;
  comment: string;
};

export async function getMenuReviews(
  menuItemId: number,
): Promise<MenuReview[]> {
  if (!Number.isInteger(menuItemId) || menuItemId <= 0) {
    throw new Error("Invalid menu item");
  }

  const supabaseServer = await createSupabaseServerClient();

  let ownCustomerName: string | null = null;
  let ownOrderIds = new Set<number>();

  const {
    data: { user },
    error: authError,
  } = await supabaseServer.auth.getUser();

  if (user && !authError) {
    const { data: customer, error: customerError } = await supabaseServer
      .from("customers")
      .select("id, fullName")
      .eq("authUserId", user.id)
      .maybeSingle();

    if (customerError) {
      console.error("Customer details retrieval failed:", customerError);
    } else if (customer) {
      ownCustomerName = customer.fullName;

      const { data: orders, error: ordersError } = await supabaseServer
        .from("orders")
        .select("id")
        .eq("customerId", customer.id);

      if (ordersError) {
        console.error("Customer orders retrieval failed:", ordersError);
        ownCustomerName = null;
      } else {
        ownOrderIds = new Set((orders ?? []).map((order) => order.id));
      }
    }
  }

  const { data: reviews, error } = await supabaseServer
    .from("menuReviews")
    .select("id, orderId, rating, comment, created_at")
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
    reviewerName:
      ownCustomerName && ownOrderIds.has(review.orderId)
        ? ownCustomerName
        : "Verified customer",
    isVerifiedPurchase: true,
  }));
}

export async function getReviewableOrders(menuItemId: number): Promise<{
  isAuthenticated: boolean;
  orders: ReviewableOrder[];
}> {
  if (!Number.isInteger(menuItemId) || menuItemId <= 0) {
    throw new Error("Invalid menu item");
  }

  const supabaseServer = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabaseServer.auth.getUser();

  if (authError || !user) {
    return {
      isAuthenticated: false,
      orders: [],
    };
  }

  const { data: deliveredOrders, error: ordersError } = await supabaseServer
    .from("orders")
    .select("id, orderNumber, created_at")
    .eq("status", "delivered")
    .order("created_at", { ascending: false });

  if (ordersError) {
    console.error("Reviewable orders retrieval failed:", ordersError);
    throw new Error("Your eligible orders could not be retrieved");
  }

  if (!deliveredOrders?.length) {
    return {
      isAuthenticated: true,
      orders: [],
    };
  }

  const deliveredOrderIds = deliveredOrders.map((order) => order.id);

  const { data: matchingOrderItems, error: orderItemsError } =
    await supabaseServer
      .from("orderItems")
      .select("orderId")
      .eq("menuItemId", menuItemId)
      .in("orderId", deliveredOrderIds);

  if (orderItemsError) {
    console.error("Reviewable order items retrieval failed:", orderItemsError);
    throw new Error("Your eligible order items could not be retrieved");
  }

  const eligibleOrderIds = [
    ...new Set(
      (matchingOrderItems ?? [])
        .map((item) => item.orderId)
        .filter((orderId): orderId is number => orderId !== null),
    ),
  ];

  if (eligibleOrderIds.length === 0) {
    return {
      isAuthenticated: true,
      orders: [],
    };
  }

  const { data: existingReviews, error: reviewsError } = await supabaseServer
    .from("menuReviews")
    .select("orderId")
    .eq("menuItemId", menuItemId)
    .in("orderId", eligibleOrderIds);

  if (reviewsError) {
    console.error("Existing menu reviews retrieval failed:", reviewsError);
    throw new Error("Your existing reviews could not be retrieved");
  }

  const reviewedOrderIds = new Set(
    (existingReviews ?? []).map((review) => review.orderId),
  );

  const reviewableOrders = deliveredOrders
    .filter(
      (order) =>
        eligibleOrderIds.includes(order.id) && !reviewedOrderIds.has(order.id),
    )
    .map((order) => ({
      id: order.id,
      orderNumber: order.orderNumber ?? `Order #${order.id}`,
      createdAt: order.created_at,
    }));

  return {
    isAuthenticated: true,
    orders: reviewableOrders,
  };
}

export async function submitMenuReview(
  input: ReviewSubmissionInput,
): Promise<{ success: true }> {
  if (
    !input ||
    !Number.isInteger(input.orderId) ||
    input.orderId <= 0 ||
    !Number.isInteger(input.menuItemId) ||
    input.menuItemId <= 0
  ) {
    throw new Error("Invalid review submission");
  }

  if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5) {
    throw new Error("Please select a rating between 1 and 5");
  }

  if (typeof input.comment !== "string") {
    throw new Error("Invalid review comment");
  }

  const comment = input.comment.trim();

  if (comment.length > 500) {
    throw new Error("Your review cannot exceed 500 characters");
  }

  const supabaseServer = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabaseServer.auth.getUser();

  if (authError || !user) {
    throw new Error("Please sign in to submit a review");
  }

  const { error } = await supabaseServer.from("menuReviews").insert({
    orderId: input.orderId,
    menuItemId: input.menuItemId,
    rating: input.rating,
    comment: comment || null,
    isVisible: true,
  });

  if (error) {
    if (error.code === "23505") {
      throw new Error("You have already reviewed this dish for that order");
    }

    if (error.code === "42501") {
      throw new Error(
        "This order is not eligible for a review. Please check your order details.",
      );
    }

    console.error("Menu review submission failed:", error);
    throw new Error("Your review could not be submitted. Please try again.");
  }

  return { success: true };
}
