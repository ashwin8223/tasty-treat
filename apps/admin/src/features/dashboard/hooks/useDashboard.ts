import { useQuery } from "@tanstack/react-query";
import { getDashboardData, getRevenueData } from "../api/apiDashboard";
import type { RevenuePeriod } from "../types";

export const dashboardQueryKey = ["dashboard"] as const;

export const dashboardRevenueQueryKey = (period: RevenuePeriod) =>
  ["dashboardRevenue", period] as const;

export function useDashboard() {
  return useQuery({
    queryKey: dashboardQueryKey,
    queryFn: getDashboardData,
  });
}

export function useDashboardRevenue(period: RevenuePeriod) {
  return useQuery({
    queryKey: dashboardRevenueQueryKey(period),
    queryFn: () => getRevenueData(period),
  });
}
