import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AnalyticsEmptyState } from "./AnalyticsEmptyState";
import { AnalyticsPanel } from "./AnalyticsPanel";
import { analyticsAxisTick, analyticsTooltipStyle } from "./chartStyles";
import { formatCurrency } from "@/lib/utils/formatCurrency";

export interface CategoryRevenueData {
  category: string;
  revenue: number;
}

interface CategoryRevenueChartProps {
  data: CategoryRevenueData[];
}

export function CategoryRevenueChart({ data }: CategoryRevenueChartProps) {
  const hasData = data.some((item) => item.revenue > 0);

  return (
    <AnalyticsPanel
      title="Revenue by category"
      description="Sales contribution across menu categories"
    >
      <div className="h-65 w-full">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data.filter((item) => item.revenue > 0)}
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
