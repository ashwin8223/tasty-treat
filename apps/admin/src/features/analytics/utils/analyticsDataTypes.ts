import { createClient } from "@/data/supabase-client";
import type { QueryData } from "@supabase/supabase-js";

const supabase = createClient();

export function getAnalyticsOrdersQuery() {
  return supabase
    .from("orders")
    .select("id, created_at, totalAmount, status, orderChannel, customerId");
}

export function getAnalyticsCustomerHistoryQuery(
  customerIds: number[],
  before: string,
) {
  return supabase
    .from("orders")
    .select("customerId, created_at, status")
    .in("customerId", customerIds)
    .lt("created_at", before);
}

export function getAnalyticsOrderItemsQuery() {
  return supabase.from("orderItems").select(`
    menuItemId,
    quantity,
    totalPrice,
    orders!orderItems_orderId_fkey!inner (
      status
    ),
    menu!orderItems_menuItemId_fkey (
      id,
      name,
      categories!menu_categoryId_fkey (
        name
      )
    )
  `);
}

export function getAnalyticsReservationsQuery() {
  return supabase.from("reservations").select("created_at");
}

export function getAnalyticsReviewsQuery(start: string, end: string) {
  return supabase
    .from("menuReviews")
    .select(
      `
      created_at,
      rating,
      menuItemId,
      menu!menuReviews_menuItemId_fkey (
        name
      )
    `,
    )
    .eq("isVisible", true)
    .gte("created_at", start)
    .lt("created_at", end);
}

export type AnalyticsOrderRow = QueryData<
  ReturnType<typeof getAnalyticsOrdersQuery>
>[number];

export type AnalyticsCustomerHistoryRow = QueryData<
  ReturnType<typeof getAnalyticsCustomerHistoryQuery>
>[number];

export type AnalyticsOrderItemRow = QueryData<
  ReturnType<typeof getAnalyticsOrderItemsQuery>
>[number];

export type AnalyticsReservationRow = QueryData<
  ReturnType<typeof getAnalyticsReservationsQuery>
>[number];

export type AnalyticsReviewRow = QueryData<
  ReturnType<typeof getAnalyticsReviewsQuery>
>[number];
