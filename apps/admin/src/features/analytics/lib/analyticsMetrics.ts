import type { AnalyticsMetric, AnalyticsMetrics } from "../types";
import type {
  AnalyticsCustomerHistoryRow,
  AnalyticsOrderRow,
} from "./analyticsDataTypes";

function isNotCancelled(status: string | null): boolean {
  return status?.trim().toLowerCase() !== "cancelled";
}

function getChange(
  current: number,
  previous: number,
): Pick<AnalyticsMetric, "change" | "positive"> {
  if (previous === 0) {
    return {
      change: current === 0 ? "0%" : "New",
      positive: current > 0,
    };
  }

  const percentage = ((current - previous) / previous) * 100;

  return {
    change: `${Math.abs(percentage).toFixed(1)}%`,
    positive: percentage >= 0,
  };
}

function getReturningCustomerShare(
  orders: AnalyticsOrderRow[],
  historicalOrders: AnalyticsCustomerHistoryRow[],
): number {
  const activeCustomerIds = new Set(
    orders
      .filter(
        (order) => order.customerId !== null && isNotCancelled(order.status),
      )
      .map((order) => order.customerId),
  );

  if (activeCustomerIds.size === 0) {
    return 0;
  }

  const historicalCustomerIds = new Set(
    historicalOrders
      .filter(
        (order) => order.customerId !== null && isNotCancelled(order.status),
      )
      .map((order) => order.customerId),
  );

  const returningCustomers = [...activeCustomerIds].filter((customerId) =>
    historicalCustomerIds.has(customerId),
  ).length;

  return (returningCustomers / activeCustomerIds.size) * 100;
}

export function getAnalyticsMetrics(
  currentOrders: AnalyticsOrderRow[],
  previousOrders: AnalyticsOrderRow[],
  historicalOrders: AnalyticsCustomerHistoryRow[],
  previousRangeStart: Date,
): AnalyticsMetrics {
  const eligibleCurrentOrders = currentOrders.filter((order) =>
    isNotCancelled(order.status),
  );

  const eligiblePreviousOrders = previousOrders.filter((order) =>
    isNotCancelled(order.status),
  );

  const revenue = eligibleCurrentOrders.reduce(
    (total, order) => total + (Number(order.totalAmount) || 0),
    0,
  );

  const previousRevenue = eligiblePreviousOrders.reduce(
    (total, order) => total + (Number(order.totalAmount) || 0),
    0,
  );

  const averageOrderValue = eligibleCurrentOrders.length
    ? revenue / eligibleCurrentOrders.length
    : 0;

  const previousAverageOrderValue = eligiblePreviousOrders.length
    ? previousRevenue / eligiblePreviousOrders.length
    : 0;

  const previousHistoricalOrders = historicalOrders.filter(
    (order) => new Date(order.created_at) < previousRangeStart,
  );

  const returningCustomers = getReturningCustomerShare(
    eligibleCurrentOrders,
    historicalOrders,
  );

  const previousReturningCustomers = getReturningCustomerShare(
    eligiblePreviousOrders,
    previousHistoricalOrders,
  );

  return {
    revenue: {
      value: revenue,
      ...getChange(revenue, previousRevenue),
    },
    orders: {
      value: eligibleCurrentOrders.length,
      ...getChange(eligibleCurrentOrders.length, eligiblePreviousOrders.length),
    },
    averageOrderValue: {
      value: averageOrderValue,
      ...getChange(averageOrderValue, previousAverageOrderValue),
    },
    returningCustomers: {
      value: returningCustomers,
      ...getChange(returningCustomers, previousReturningCustomers),
    },
  };
}
