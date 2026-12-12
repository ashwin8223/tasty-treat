import { useQuery } from "@tanstack/react-query";
import { getAnalyticsData } from "../api/apiAnalytics";
import type { AnalyticsPeriod } from "../types";

export const analyticsQueryKey = (period: AnalyticsPeriod) =>
  ["analytics", period] as const;

export function useAnalytics(period: AnalyticsPeriod) {
  return useQuery({
    queryKey: analyticsQueryKey(period),
    queryFn: () => getAnalyticsData(period),
  });
}
