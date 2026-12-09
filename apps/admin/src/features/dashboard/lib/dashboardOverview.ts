import { createClient } from "@/data/supabase-client";
import type {
  DashboardRecentOrder,
  DashboardStats,
  OrderChannel,
  TopMenuItem,
} from "../types";
import {
  DAY_IN_MS,
  formatDate,
  getAllPages,
  getChange,
  isNotCancelled,
  mapOrderStatus,
  throwIfQueryError,
} from "./dashboardUtils";

type DashboardClient = ReturnType<typeof createClient>;

const channelOptions: OrderChannel[] = [
  { name: "Dine in", color: "#e8794a", value: 0 },
  { name: "Delivery", color: "#6479d8", value: 0 },
  { name: "Pickup", color: "#37a78b", value: 0 },
  { name: "Not specified", color: "#9ca3af", value: 0 },
];

export async function getDashboardStats(
  supabase: DashboardClient,
): Promise<DashboardStats> {
  const now = new Date();
  const currentStart = new Date(now.getTime() - 7 * DAY_IN_MS);
  const previousStart = new Date(now.getTime() - 14 * DAY_IN_MS);

  const [
    orders,
    currentReservationsResult,
    previousReservationsResult,
    currentCustomersResult,
    previousCustomersResult,
  ] = await Promise.all([
    getAllPages((from, to) =>
      supabase
        .from("orders")
        .select("id, created_at, totalAmount, status")
        .gte("created_at", previousStart.toISOString())
        .lt("created_at", now.toISOString())
        .order("id", { ascending: true })
        .range(from, to),
    ),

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

  throwIfQueryError(currentReservationsResult.error);
  throwIfQueryError(previousReservationsResult.error);
  throwIfQueryError(currentCustomersResult.error);
  throwIfQueryError(previousCustomersResult.error);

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

export async function getOrderMix(
  supabase: DashboardClient,
): Promise<OrderChannel[]> {
  const orders = await getAllPages((from, to) =>
    supabase
      .from("orders")
      .select("id, orderChannel, status")
      .order("id", { ascending: true })
      .range(from, to),
  );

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
    value:
      total === 0
        ? 0
        : Number((((counts.get(channel.name) ?? 0) / total) * 100).toFixed(1)),
  }));
}

export async function getRecentOrders(
  supabase: DashboardClient,
): Promise<DashboardRecentOrder[]> {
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

  throwIfQueryError(error);

  return (data ?? []).map((order) => ({
    id: order.orderNumber ?? `#${order.id}`,
    customer: order.customers?.fullName ?? "Guest",
    date: formatDate(order.created_at),
    amount: order.totalAmount ?? 0,
    status: mapOrderStatus(order.status),
    method: order.orderChannel ?? "Not specified",
  }));
}

export async function getTopItems(
  supabase: DashboardClient,
): Promise<TopMenuItem[]> {
  const startDate = new Date(Date.now() - 7 * DAY_IN_MS);

  const items = await getAllPages((from, to) =>
    supabase
      .from("orderItems")
      .select(
        `
        id,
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
      .order("id", { ascending: true })
      .range(from, to),
  );

  const groupedItems = items.reduce((groups, item) => {
    if (
      item.menuItemId === null ||
      item.menu === null ||
      !isNotCancelled(item.orders.status)
    ) {
      return groups;
    }

    const existing = groups.get(item.menuItemId);

    groups.set(item.menuItemId, {
      name: item.menu.name ?? "Unnamed item",
      category: item.menu.categories?.name ?? "Uncategorized",
      sold: (existing?.sold ?? 0) + (Number(item.quantity) || 0),
      revenue: (existing?.revenue ?? 0) + (Number(item.totalPrice) || 0),
    });

    return groups;
  }, new Map<number, Omit<TopMenuItem, "share">>());

  const sortedItems = [...groupedItems.values()].sort(
    (a, b) => b.sold - a.sold,
  );

  const highestQuantity = sortedItems[0]?.sold ?? 0;

  return sortedItems.slice(0, 5).map((item) => ({
    ...item,
    share:
      highestQuantity === 0
        ? 0
        : Math.round((item.sold / highestQuantity) * 100),
  }));
}
