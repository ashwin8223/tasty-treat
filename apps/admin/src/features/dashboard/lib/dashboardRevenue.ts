import { createClient } from "@/data/supabase-client";
import type { RevenuePeriod, RevenuePoint } from "../types";
import { getAllPages, getDateKey, isNotCancelled } from "./dashboardUtils";

export async function getRevenueData(
  period: RevenuePeriod,
): Promise<RevenuePoint[]> {
  const supabase = createClient();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startDate = new Date(today);
  startDate.setDate(startDate.getDate() - (period - 1));

  const orders = await getAllPages((from, to) =>
    supabase
      .from("orders")
      .select("id, created_at, totalAmount, status")
      .gte("created_at", startDate.toISOString())
      .lt("created_at", new Date().toISOString())
      .order("id", { ascending: true })
      .range(from, to),
  );

  const dates = Array.from({ length: period }, (_, index) => {
    const date = new Date(startDate);
    date.setDate(date.getDate() + index);

    return {
      key: getDateKey(date),
      date,
    };
  });

  const revenueByDay = orders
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
