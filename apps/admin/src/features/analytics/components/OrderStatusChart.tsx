import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { OrderStatusData } from "../types";
import { AnalyticsEmptyState } from "./AnalyticsEmptyState";
import { AnalyticsPanel } from "./AnalyticsPanel";
import { analyticsAxisTick, analyticsTooltipStyle } from "./chartStyles";

type OrderStatusChartProps = {
  data: OrderStatusData[];
};

export function OrderStatusChart({ data }: OrderStatusChartProps) {
  const chartData = data
    .filter((item) => item.count > 0)
    .map((item) => ({
      ...item,
      fill: item.color,
    }));

  const hasData = chartData.length > 0;

  return (
    <AnalyticsPanel
      title="Orders by status"
      description="Current distribution across order statuses"
    >
      <div className="h-65 w-full">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 4, right: 12, left: 8, bottom: 4 }}
            >
              <CartesianGrid stroke="var(--border-subtle)" horizontal={false} />

              <XAxis
                type="number"
                axisLine={false}
                tickLine={false}
                tick={analyticsAxisTick}
              />

              <YAxis
                type="category"
                dataKey="status"
                width={78}
                axisLine={false}
                tickLine={false}
                tick={analyticsAxisTick}
              />

              <Tooltip
                contentStyle={analyticsTooltipStyle}
                formatter={(value) => [
                  Number(value).toLocaleString("en-US"),
                  "Orders",
                ]}
              />

              <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={22} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <AnalyticsEmptyState message="No orders found for this period." />
        )}
      </div>
    </AnalyticsPanel>
  );
}
