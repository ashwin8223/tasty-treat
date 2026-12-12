import { createClient } from "@/data/supabase-client";
import {
  getDashboardStats,
  getOrderMix,
  getRecentOrders,
  getTopItems,
} from "../utils/dashboardOverview";
import { getRevenueData } from "../utils/dashboardRevenue";
import type { DashboardData } from "../types";

export type {
  DashboardData,
  DashboardRecentOrder,
  DashboardStats,
  OrderChannel,
  RevenuePeriod,
  RevenuePoint,
  TopMenuItem,
} from "../types";

export { getRevenueData };

export async function getDashboardData(): Promise<DashboardData> {
  const supabase = createClient();

  const [stats, orderMix, recentOrders, topItems] = await Promise.all([
    getDashboardStats(supabase),
    getOrderMix(supabase),
    getRecentOrders(supabase),
    getTopItems(supabase),
  ]);

  return {
    stats,
    orderMix,
    recentOrders,
    topItems,
  };
}
