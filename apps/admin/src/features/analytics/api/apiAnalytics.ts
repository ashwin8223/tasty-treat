import type { AnalyticsData, AnalyticsPeriod } from "../types";

import {
  getAnalyticsCustomerHistoryQuery,
  getAnalyticsOrderItemsQuery,
  getAnalyticsOrdersQuery,
  getAnalyticsReservationsQuery,
  getAnalyticsReviewsQuery,
} from "../utils/analyticsDataTypes";

import type {
  AnalyticsCustomerHistoryRow,
  AnalyticsOrderItemRow,
  AnalyticsOrderRow,
  AnalyticsReservationRow,
  AnalyticsReviewRow,
} from "../utils/analyticsDataTypes";

import {
  getCategoryRevenue,
  getCustomerFeedback,
  getOrderChannels,
  getOrderStatuses,
  getPeakOrderingHours,
  getReservationActivity,
  getRevenuePerformance,
  getTopSellingItems,
} from "../utils/analyticsChartData";

import { getPeriodRange, getPreviousRange } from "../utils/analyticsDateUtils";

import { getAnalyticsMetrics } from "../utils/analyticsMetrics";

export type {
  AnalyticsData,
  AnalyticsMetric,
  AnalyticsMetrics,
  AnalyticsPeriod,
  CategoryRevenueData,
  CustomerFeedbackData,
  HourlyOrderData,
  OrderChannelData,
  OrderStatusData,
  RatingDistributionPoint,
  ReservationActivityData,
  RevenuePerformancePoint,
  TopRatedDishData,
} from "../types";

const PAGE_SIZE = 1000;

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

async function getAllCustomerHistory(
  customerIds: number[],
  before: string,
): Promise<AnalyticsCustomerHistoryRow[]> {
  if (customerIds.length === 0) {
    return [];
  }

  return getAllPages<AnalyticsCustomerHistoryRow>((from, to) =>
    getAnalyticsCustomerHistoryQuery(customerIds, before)
      .order("id", { ascending: true })
      .range(from, to),
  );
}

export async function getAnalyticsData(
  period: AnalyticsPeriod,
): Promise<AnalyticsData> {
  const range = getPeriodRange(period);
  const previousRange = getPreviousRange(range, period);

  const [allOrders, orderItems, reservations, reviews] = await Promise.all([
    getAllPages<AnalyticsOrderRow>((from, to) =>
      getAnalyticsOrdersQuery()
        .gte("created_at", previousRange.start.toISOString())
        .lt("created_at", range.end.toISOString())
        .order("id", { ascending: true })
        .range(from, to),
    ),

    getAllPages<AnalyticsOrderItemRow>((from, to) =>
      getAnalyticsOrderItemsQuery()
        .gte("orders.created_at", range.start.toISOString())
        .lt("orders.created_at", range.end.toISOString())
        .order("id", { ascending: true })
        .range(from, to),
    ),

    getAllPages<AnalyticsReservationRow>((from, to) =>
      getAnalyticsReservationsQuery()
        .gte("created_at", range.start.toISOString())
        .lt("created_at", range.end.toISOString())
        .order("id", { ascending: true })
        .range(from, to),
    ),

    getAllPages<AnalyticsReviewRow>((from, to) =>
      getAnalyticsReviewsQuery(
        range.start.toISOString(),
        range.end.toISOString(),
      )
        .order("created_at", { ascending: true })
        .range(from, to),
    ),
  ]);

  const currentOrders = allOrders.filter(
    (order) => new Date(order.created_at) >= range.start,
  );

  const previousOrders = allOrders.filter(
    (order) => new Date(order.created_at) < range.start,
  );

  const customerIds = [
    ...new Set(
      allOrders
        .map((order) => order.customerId)
        .filter((customerId): customerId is number => customerId !== null),
    ),
  ];

  const historicalOrders = await getAllCustomerHistory(
    customerIds,
    range.start.toISOString(),
  );

  return {
    metrics: getAnalyticsMetrics(
      currentOrders,
      previousOrders,
      historicalOrders,
      previousRange.start,
    ),
    revenuePerformance: getRevenuePerformance(currentOrders, range, period),
    orderChannels: getOrderChannels(currentOrders),
    orderStatuses: getOrderStatuses(currentOrders),
    categoryRevenue: getCategoryRevenue(orderItems),
    topSellingItems: getTopSellingItems(orderItems),
    reservationActivity: getReservationActivity(reservations, range, period),
    peakOrderingHours: getPeakOrderingHours(currentOrders),
    customerFeedback: getCustomerFeedback(reviews),
  };
}
