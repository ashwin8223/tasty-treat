import { useQuery } from "@tanstack/react-query";
import { getAnalyticsData, type AnalyticsPeriod } from "./apiAnalytics";

export function useAnalytics(period: AnalyticsPeriod) {
  return useQuery({
    queryKey: ["analytics", period],
    queryFn: () => getAnalyticsData(period),
  });
}
