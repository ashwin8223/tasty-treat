import { createClient } from "../../data/supabase-client";

const supabase = createClient();

export type AnalyticsPeriod = "7d" | "30d" | "90d" | "12m";

interface DateRange {
  start: Date;
  end: Date;
}

interface OrderRow {
  id: number;
  created_at: string;
  totalAmount: number | null;
  status: string | null;
  orderChannel: string | null;
  customerId: number | null;
}

interface OrderItemRow {
  menuItemId: number | null;
  quantity: number | null;
  totalPrice: number | null;
  orders: {
    status: string | null;
  };
  menu: {
    id: number;
    name: string | null;
    categories: {
      name: string | null;
    } | null;
  } | null;
}

interface ReservationRow {
  created_at: string;
}

export interface AnalyticsMetric {
  value: number;
  change: string;
  positive: boolean;
}

export interface AnalyticsMetrics {
  revenue: AnalyticsMetric;
  orders: AnalyticsMetric;
  averageOrderValue: AnalyticsMetric;
  returningCustomers: AnalyticsMetric;
}

export interface RevenuePerformancePoint {
  label: string;
  revenue: number;
  orders: number;
}

export interface OrderChannelData {
  name: string;
  value: number;
  color: string;
}

export interface OrderStatusData {
  status: string;
  count: number;
  color: string;
}

export interface CategoryRevenueData {
  category: string;
  revenue: number;
}

export interface TopSellingItemData {
  name: string;
  sold: number;
  revenue: number;
}

export interface ReservationActivityData {
  day: string;
  reservations: number;
}

export interface HourlyOrderData {
  hour: string;
  orders: number;
}

export interface AnalyticsData {
  metrics: AnalyticsMetrics;
  revenuePerformance: RevenuePerformancePoint[];
  orderChannels: OrderChannelData[];
  orderStatuses: OrderStatusData[];
  categoryRevenue: CategoryRevenueData[];
  topSellingItems: TopSellingItemData[];
  reservationActivity: ReservationActivityData[];
  peakOrderingHours: HourlyOrderData[];
}

interface TimeBucket {
  key: string;
  label: string;
}

const DAY_IN_MS = 24 * 60 * 60 * 1000;

const channelOptions = [
  { name: "Dine in", color: "#e8794a" },
  { name: "Delivery", color: "#6687df" },
  { name: "Pickup", color: "#35a783" },
  { name: "Not specified", color: "#9ca3af" },
];

const statusColors: Record<string, string> = {
  pending: "#d39a3d",
  confirmed: "#35a783",
  preparing: "#6687df",
  "out for delivery": "#8b79d9",
  delivered: "#269b73",
  completed: "#269b73",
  cancelled: "#d66c6c",
  rejected: "#d66c6c",
};

function isNotCancelled(status: string | null): boolean {
  return status?.toLowerCase() !== "cancelled";
}

function getPeriodRange(period: AnalyticsPeriod): DateRange {
  const end = new Date();
  const start = new Date(end);

  if (period === "12m") {
    start.setDate(1);
    start.setHours(0, 0, 0, 0);
    start.setMonth(start.getMonth() - 11);
  } else {
    const days = Number.parseInt(period, 10);
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - (days - 1));
  }

  return { start, end };
}

function getPreviousRange(range: DateRange): DateRange {
  const duration = range.end.getTime() - range.start.getTime();

  return {
    start: new Date(range.start.getTime() - duration),
    end: range.start,
  };
}

function getDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDateLabel(date: Date, period: AnalyticsPeriod): string {
  if (period === "7d") {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
    });
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: period === "12m" ? undefined : "numeric",
  });
}

function getTimeBuckets(
  range: DateRange,
  period: AnalyticsPeriod,
): TimeBucket[] {
  if (period === "12m") {
    return Array.from({ length: 12 }, (_, index) => {
      const date = new Date(range.start);
      date.setMonth(date.getMonth() + index);

      return {
        key: `${date.getFullYear()}-${date.getMonth()}`,
        label: date.toLocaleDateString("en-US", {
          month: "short",
        }),
      };
    });
  }

  if (period === "90d") {
    return Array.from({ length: 13 }, (_, index) => {
      const date = new Date(range.start.getTime() + index * 7 * DAY_IN_MS);

      return {
        key: String(index),
        label: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
      };
    });
  }

  const days = period === "7d" ? 7 : 30;

  return Array.from({ length: days }, (_, index) => {
    const date = new Date(range.start);
    date.setDate(date.getDate() + index);

    return {
      key: getDateKey(date),
      label: formatDateLabel(date, period),
    };
  });
}

function getBucketKey(
  date: Date,
  range: DateRange,
  period: AnalyticsPeriod,
): string {
  if (period === "12m") {
    return `${date.getFullYear()}-${date.getMonth()}`;
  }

  if (period === "90d") {
    const index = Math.floor(
      (date.getTime() - range.start.getTime()) / (7 * DAY_IN_MS),
    );

    return String(index);
  }

  return getDateKey(date);
}

function getChange(
  current: number,
  previous: number,
): { change: string; positive: boolean } {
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

function getReturningCustomerShare(orders: OrderRow[]): number {
  const customerOrders = orders
    .filter(
      (order) => order.customerId !== null && isNotCancelled(order.status),
    )
    .reduce((groups, order) => {
      const customerId = order.customerId!;

      groups.set(customerId, (groups.get(customerId) ?? 0) + 1);

      return groups;
    }, new Map<number, number>());

  const totalCustomers = customerOrders.size;

  if (!totalCustomers) return 0;

  const returningCustomers = [...customerOrders.values()].filter(
    (count) => count >= 2,
  ).length;

  return (returningCustomers / totalCustomers) * 100;
}

function getMetrics(
  currentOrders: OrderRow[],
  previousOrders: OrderRow[],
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

  const returningCustomers = getReturningCustomerShare(eligibleCurrentOrders);

  const previousReturningCustomers = getReturningCustomerShare(
    eligiblePreviousOrders,
  );

  const revenueChange = getChange(revenue, previousRevenue);
  const ordersChange = getChange(
    eligibleCurrentOrders.length,
    eligiblePreviousOrders.length,
  );
  const averageOrderValueChange = getChange(
    averageOrderValue,
    previousAverageOrderValue,
  );
  const returningCustomersChange = getChange(
    returningCustomers,
    previousReturningCustomers,
  );

  return {
    revenue: {
      value: revenue,
      ...revenueChange,
    },
    orders: {
      value: eligibleCurrentOrders.length,
      ...ordersChange,
    },
    averageOrderValue: {
      value: averageOrderValue,
      ...averageOrderValueChange,
    },
    returningCustomers: {
      value: returningCustomers,
      ...returningCustomersChange,
    },
  };
}

function getRevenuePerformance(
  orders: OrderRow[],
  range: DateRange,
  period: AnalyticsPeriod,
): RevenuePerformancePoint[] {
  const buckets = getTimeBuckets(range, period);

  const groupedOrders = orders
    .filter((order) => isNotCancelled(order.status))
    .reduce((groups, order) => {
      const key = getBucketKey(new Date(order.created_at), range, period);

      const existing = groups.get(key) ?? {
        revenue: 0,
        orders: 0,
      };

      groups.set(key, {
        revenue: existing.revenue + (Number(order.totalAmount) || 0),
        orders: existing.orders + 1,
      });

      return groups;
    }, new Map<string, { revenue: number; orders: number }>());

  return buckets.map((bucket) => ({
    label: bucket.label,
    revenue: groupedOrders.get(bucket.key)?.revenue ?? 0,
    orders: groupedOrders.get(bucket.key)?.orders ?? 0,
  }));
}

function getOrderChannels(orders: OrderRow[]): OrderChannelData[] {
  const counts = orders
    .filter((order) => isNotCancelled(order.status))
    .reduce((groups, order) => {
      const channel =
        channelOptions.find((option) => option.name === order.orderChannel)
          ?.name ?? "Not specified";

      groups.set(channel, (groups.get(channel) ?? 0) + 1);

      return groups;
    }, new Map<string, number>());

  const total = [...counts.values()].reduce((sum, count) => sum + count, 0);

  return channelOptions.map((channel) => ({
    ...channel,
    value: total
      ? Number((((counts.get(channel.name) ?? 0) / total) * 100).toFixed(1))
      : 0,
  }));
}

function getOrderStatuses(orders: OrderRow[]): OrderStatusData[] {
  const counts = orders.reduce((groups, order) => {
    const status = order.status?.trim() || "Unknown";

    groups.set(status, (groups.get(status) ?? 0) + 1);

    return groups;
  }, new Map<string, number>());

  return [...counts.entries()]
    .map(([status, count]) => ({
      status,
      count,
      color: statusColors[status.toLowerCase()] ?? "#9ca3af",
    }))
    .sort((a, b) => b.count - a.count);
}

function getCategoryRevenue(items: OrderItemRow[]): CategoryRevenueData[] {
  const categories = items
    .filter(
      (item) =>
        item.menu !== null &&
        item.menuItemId !== null &&
        isNotCancelled(item.orders.status),
    )
    .reduce((groups, item) => {
      const category = item.menu?.categories?.name ?? "Uncategorized";

      groups.set(
        category,
        (groups.get(category) ?? 0) + (Number(item.totalPrice) || 0),
      );

      return groups;
    }, new Map<string, number>());

  return [...categories.entries()]
    .map(([category, revenue]) => ({ category, revenue }))
    .sort((a, b) => b.revenue - a.revenue);
}

function getTopSellingItems(items: OrderItemRow[]): TopSellingItemData[] {
  const menuItems = items
    .filter(
      (item) =>
        item.menu !== null &&
        item.menuItemId !== null &&
        isNotCancelled(item.orders.status),
    )
    .reduce((groups, item) => {
      const menuItemId = item.menuItemId!;
      const existing = groups.get(menuItemId);

      groups.set(menuItemId, {
        name: item.menu?.name ?? "Unnamed item",
        sold: (existing?.sold ?? 0) + (Number(item.quantity) || 0),
        revenue: (existing?.revenue ?? 0) + (Number(item.totalPrice) || 0),
      });

      return groups;
    }, new Map<number, TopSellingItemData>());

  return [...menuItems.values()].sort((a, b) => b.sold - a.sold).slice(0, 5);
}

function getReservationActivity(
  reservations: ReservationRow[],
  range: DateRange,
  period: AnalyticsPeriod,
): ReservationActivityData[] {
  const buckets = getTimeBuckets(range, period);

  const counts = reservations.reduce((groups, reservation) => {
    const key = getBucketKey(new Date(reservation.created_at), range, period);

    groups.set(key, (groups.get(key) ?? 0) + 1);

    return groups;
  }, new Map<string, number>());

  return buckets.map((bucket) => ({
    day: bucket.label,
    reservations: counts.get(bucket.key) ?? 0,
  }));
}

function getPeakOrderingHours(orders: OrderRow[]): HourlyOrderData[] {
  const counts = orders
    .filter((order) => isNotCancelled(order.status))
    .reduce((groups, order) => {
      const hour = new Date(order.created_at).getHours();

      groups.set(hour, (groups.get(hour) ?? 0) + 1);

      return groups;
    }, new Map<number, number>());

  return Array.from({ length: 24 }, (_, hour) => ({
    hour: new Date(2000, 0, 1, hour).toLocaleTimeString("en-US", {
      hour: "numeric",
      hour12: true,
    }),
    orders: counts.get(hour) ?? 0,
  }));
}

export async function getAnalyticsData(
  period: AnalyticsPeriod,
): Promise<AnalyticsData> {
  const range = getPeriodRange(period);
  const previousRange = getPreviousRange(range);

  const [ordersResult, orderItemsResult, reservationsResult] =
    await Promise.all([
      supabase
        .from("orders")
        .select("id, created_at, totalAmount, status, orderChannel, customerId")
        .gte("created_at", previousRange.start.toISOString())
        .lt("created_at", range.end.toISOString())
        .range(0, 4999),

      supabase
        .from("orderItems")
        .select(
          `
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
      `,
        )
        .gte("orders.created_at", range.start.toISOString())
        .lt("orders.created_at", range.end.toISOString())
        .range(0, 4999),

      supabase
        .from("reservations")
        .select("created_at")
        .gte("created_at", range.start.toISOString())
        .lt("created_at", range.end.toISOString())
        .range(0, 4999),
    ]);

  if (ordersResult.error) {
    throw new Error(ordersResult.error.message);
  }

  if (orderItemsResult.error) {
    throw new Error(orderItemsResult.error.message);
  }

  if (reservationsResult.error) {
    throw new Error(reservationsResult.error.message);
  }

  const allOrders = (ordersResult.data ?? []) as OrderRow[];
  const orderItems = (orderItemsResult.data ?? []) as unknown as OrderItemRow[];
  const reservations = (reservationsResult.data ?? []) as ReservationRow[];

  const currentOrders = allOrders.filter(
    (order) => new Date(order.created_at) >= range.start,
  );

  const previousOrders = allOrders.filter(
    (order) => new Date(order.created_at) < range.start,
  );

  return {
    metrics: getMetrics(currentOrders, previousOrders),
    revenuePerformance: getRevenuePerformance(currentOrders, range, period),
    orderChannels: getOrderChannels(currentOrders),
    orderStatuses: getOrderStatuses(currentOrders),
    categoryRevenue: getCategoryRevenue(orderItems),
    topSellingItems: getTopSellingItems(orderItems),
    reservationActivity: getReservationActivity(reservations, range, period),
    peakOrderingHours: getPeakOrderingHours(currentOrders),
  };
}
