import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { CategoryRevenueData } from "../types";
import { formatCurrency } from "@/lib/utils/formatCurrency";
import { AnalyticsEmptyState } from "./AnalyticsEmptyState";
import { AnalyticsPanel } from "./AnalyticsPanel";
import { analyticsAxisTick, analyticsTooltipStyle } from "./chartStyles";

type CategoryRevenueChartProps = {
  data: CategoryRevenueData[];
};

export function CategoryRevenueChart({ data }: CategoryRevenueChartProps) {
  const chartData = data.filter((item) => item.revenue > 0);

  return (
    <AnalyticsPanel
      title="Revenue by category"
      description="Sales contribution across menu categories"
    >
      <div className="h-65 w-full">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
            >
              <CartesianGrid
                stroke="var(--border-subtle)"
                strokeDasharray="4 5"
                vertical={false}
              />

              <XAxis
                dataKey="category"
                axisLine={false}
                tickLine={false}
                tick={analyticsAxisTick}
                dy={8}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={analyticsAxisTick}
                tickFormatter={(value) => formatCurrency(Number(value))}
              />

              <Tooltip
                contentStyle={analyticsTooltipStyle}
                formatter={(value) => [
                  formatCurrency(Number(value)),
                  "Revenue",
                ]}
              />

              <Bar
                dataKey="revenue"
                fill="var(--accent)"
                radius={[6, 6, 0, 0]}
                barSize={34}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <AnalyticsEmptyState message="No category revenue available." />
        )}
      </div>
    </AnalyticsPanel>
  );
}
