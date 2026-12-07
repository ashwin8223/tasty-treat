import { createClient } from "../../data/supabase-client";
import type { OrderStatus } from "../orders/types";

const supabase = createClient();

export type RevenuePeriod = 7 | 30 | 90;

export interface DashboardStats {
  revenue: number;
  revenueChange: string;
  revenuePositive: boolean;
  orders: number;
  ordersChange: string;
  ordersPositive: boolean;
  reservations: number;
  reservationsChange: string;
  reservationsPositive: boolean;
  customers: number;
  customersChange: string;
  customersPositive: boolean;
}

export interface RevenuePoint {
  day: string;
  revenue: number;
}

export interface OrderChannel {
  name: string;
  value: number;
  color: string;
}

export interface DashboardRecentOrder {
  id: string;
  customer: string;
  date: string;
  amount: number;
  status: OrderStatus;
  method: string;
}

export interface TopMenuItem {
  name: string;
  category: string;
  sold: number;
  revenue: number;
  share: number;
}

export interface DashboardData {
  stats: DashboardStats;
  orderMix: OrderChannel[];
  recentOrders: DashboardRecentOrder[];
  topItems: TopMenuItem[];
}

interface OrderStatsRow {
  created_at: string;
  totalAmount: number | null;
  status: string | null;
}

interface RecentOrderRow {
  id: number;
  orderNumber: string | null;
  created_at: string;
  totalAmount: number | null;
  status: string | null;
  orderChannel: string | null;
  customers: {
    fullName: string | null;
  } | null;
}

interface TopOrderItemRow {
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

const DAY_IN_MS = 24 * 60 * 60 * 1000;

const channelOptions = [
  { name: "Dine in", color: "#e8794a" },
  { name: "Delivery", color: "#6479d8" },
  { name: "Pickup", color: "#37a78b" },
  { name: "Not specified", color: "#9ca3af" },
];

function isNotCancelled(status: string | null): boolean {
  return status?.toLowerCase() !== "cancelled";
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

function mapOrderStatus(status: string | null): OrderStatus {
  switch (status?.toLowerCase()) {
    case "pending":
      return "Pending";
    case "confirmed":
      return "Confirmed";
    case "preparing":
      return "Preparing";
    case "out-for-delivery":
      return "On the way";
    case "delivered":
      return "Completed";
    case "cancelled":
      return "Cancelled";
    default:
      return "Unknown";
  }
}

function getDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDate(date: string): string {
  return new Date(date).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

async function getDashboardStats(): Promise<DashboardStats> {
  const now = new Date();
  const currentStart = new Date(now.getTime() - 7 * DAY_IN_MS);
  const previousStart = new Date(now.getTime() - 14 * DAY_IN_MS);

  const [
    ordersResult,
    currentReservationsResult,
    previousReservationsResult,
    currentCustomersResult,
    previousCustomersResult,
  ] = await Promise.all([
    supabase
      .from("orders")
      .select("created_at, totalAmount, status")
      .gte("created_at", previousStart.toISOString())
      .lt("created_at", now.toISOString())
      .range(0, 4999),

    supabase
      .from("reservations")
      .select("id", { count: "exact", head: true })
      .gte("created_at", currentStart.toISOString())
      .lt("created_at", now.toISOString()),

    supabase
      .from("reservations")
      .select("id", { count: "exact", head: true })
      .gte("created_at", previousStart.toISOString())
      .lt("created_at", currentStart.toISOString()),

    supabase
      .from("customers")
      .select("id", { count: "exact", head: true })
      .gte("created_at", currentStart.toISOString())
      .lt("created_at", now.toISOString()),

    supabase
      .from("customers")
      .select("id", { count: "exact", head: true })
      .gte("created_at", previousStart.toISOString())
      .lt("created_at", currentStart.toISOString()),
  ]);

  if (ordersResult.error) throw new Error(ordersResult.error.message);
  if (currentReservationsResult.error) {
    throw new Error(currentReservationsResult.error.message);
  }
  if (previousReservationsResult.error) {
    throw new Error(previousReservationsResult.error.message);
  }
  if (currentCustomersResult.error) {
    throw new Error(currentCustomersResult.error.message);
  }
  if (previousCustomersResult.error) {
    throw new Error(previousCustomersResult.error.message);
  }

  const orders = (ordersResult.data ?? []) as OrderStatsRow[];

  const currentOrders = orders.filter(
    (order) =>
      new Date(order.created_at) >= currentStart &&
      isNotCancelled(order.status),
  );

  const previousOrders = orders.filter(
    (order) =>
      new Date(order.created_at) < currentStart && isNotCancelled(order.status),
  );

  const currentRevenue = currentOrders.reduce(
    (total, order) => total + (Number(order.totalAmount) || 0),
    0,
  );

  const previousRevenue = previousOrders.reduce(
    (total, order) => total + (Number(order.totalAmount) || 0),
    0,
  );

  const revenueChange = getChange(currentRevenue, previousRevenue);
  const ordersChange = getChange(currentOrders.length, previousOrders.length);

  const currentReservations = currentReservationsResult.count ?? 0;
  const previousReservations = previousReservationsResult.count ?? 0;
  const reservationsChange = getChange(
    currentReservations,
    previousReservations,
  );

  const currentCustomers = currentCustomersResult.count ?? 0;
  const previousCustomers = previousCustomersResult.count ?? 0;
  const customersChange = getChange(currentCustomers, previousCustomers);

  return {
    revenue: currentRevenue,
    revenueChange: revenueChange.change,
    revenuePositive: revenueChange.positive,
    orders: currentOrders.length,
    ordersChange: ordersChange.change,
    ordersPositive: ordersChange.positive,
    reservations: currentReservations,
    reservationsChange: reservationsChange.change,
    reservationsPositive: reservationsChange.positive,
    customers: currentCustomers,
    customersChange: customersChange.change,
    customersPositive: customersChange.positive,
  };
}

async function getOrderMix(): Promise<OrderChannel[]> {
  const { data, error } = await supabase
    .from("orders")
    .select("orderChannel, status")
    .range(0, 4999);

  if (error) throw new Error(error.message);

  const counts = (data ?? [])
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
    value:
      total === 0
        ? 0
        : Number((((counts.get(channel.name) ?? 0) / total) * 100).toFixed(1)),
  }));
}

async function getRecentOrders(): Promise<DashboardRecentOrder[]> {
  const { data, error } = await supabase
    .from("orders")
    .select(
      `
      id,
      orderNumber,
      created_at,
      totalAmount,
      status,
      orderChannel,
      customers!orders_customerId_fkey (
        fullName
      )
    `,
    )
    .order("created_at", { ascending: false })
    .limit(5);

  if (error) throw new Error(error.message);

  return ((data ?? []) as unknown as RecentOrderRow[]).map((order) => ({
    id: order.orderNumber ?? `#${order.id}`,
    customer: order.customers?.fullName ?? "Guest",
    date: formatDate(order.created_at),
    amount: order.totalAmount ?? 0,
    status: mapOrderStatus(order.status),
    method: order.orderChannel ?? "Not specified",
  }));
}

async function getTopItems(): Promise<TopMenuItem[]> {
  const startDate = new Date(Date.now() - 7 * DAY_IN_MS);

  const { data, error } = await supabase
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
    .gte("orders.created_at", startDate.toISOString())
    .range(0, 4999);

  if (error) throw new Error(error.message);

  const items = ((data ?? []) as unknown as TopOrderItemRow[])
    .filter(
      (item) =>
        item.menuItemId !== null &&
        item.menu !== null &&
        isNotCancelled(item.orders.status),
    )
    .reduce((groups, item) => {
      const menuItemId = item.menuItemId!;
      const existing = groups.get(menuItemId);

      groups.set(menuItemId, {
        name: item.menu!.name ?? "Unnamed item",
        category: item.menu!.categories?.name ?? "Uncategorized",
        sold: (existing?.sold ?? 0) + (Number(item.quantity) || 0),
        revenue: (existing?.revenue ?? 0) + (Number(item.totalPrice) || 0),
      });

      return groups;
    }, new Map<number, Omit<TopMenuItem, "share">>());

  const sortedItems = [...items.values()].sort((a, b) => b.sold - a.sold);

  const highestQuantity = sortedItems[0]?.sold ?? 0;

  return sortedItems.slice(0, 5).map((item) => ({
    ...item,
    share:
      highestQuantity === 0
        ? 0
        : Math.round((item.sold / highestQuantity) * 100),
  }));
}

export async function getDashboardData(): Promise<DashboardData> {
  const [stats, orderMix, recentOrders, topItems] = await Promise.all([
    getDashboardStats(),
    getOrderMix(),
    getRecentOrders(),
    getTopItems(),
  ]);

  return {
    stats,
    orderMix,
    recentOrders,
    topItems,
  };
}

export async function getRevenueData(
  period: RevenuePeriod,
): Promise<RevenuePoint[]> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startDate = new Date(today);
  startDate.setDate(startDate.getDate() - (period - 1));

  const { data, error } = await supabase
    .from("orders")
    .select("created_at, totalAmount, status")
    .gte("created_at", startDate.toISOString())
    .lt("created_at", new Date().toISOString())
    .range(0, 4999);

  if (error) throw new Error(error.message);

  const dates = Array.from({ length: period }, (_, index) => {
    const date = new Date(startDate);
    date.setDate(date.getDate() + index);

    return {
      key: getDateKey(date),
      date,
    };
  });

  const revenueByDay = ((data ?? []) as OrderStatsRow[])
    .filter((order) => isNotCancelled(order.status))
    .reduce((groups, order) => {
      const dateKey = getDateKey(new Date(order.created_at));

      groups.set(
        dateKey,
        (groups.get(dateKey) ?? 0) + (Number(order.totalAmount) || 0),
      );

      return groups;
    }, new Map<string, number>());

  return dates.map(({ key, date }) => ({
    day:
      period === 7
        ? date.toLocaleDateString("en-US", { weekday: "short" })
        : date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          }),
    revenue: revenueByDay.get(key) ?? 0,
  }));
}
