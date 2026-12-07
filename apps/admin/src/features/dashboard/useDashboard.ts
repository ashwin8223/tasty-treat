import { useQuery } from "@tanstack/react-query";
import {
  getDashboardData,
  getRevenueData,
  type RevenuePeriod,
} from "./apiDashboard";

export function useDashboard() {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboardData,
  });
}

export function useDashboardRevenue(period: RevenuePeriod) {
  return useQuery({
    queryKey: ["dashboardRevenue", period],
    queryFn: () => getRevenueData(period),
  });
}
