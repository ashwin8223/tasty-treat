import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AnalyticsEmptyState } from "./AnalyticsEmptyState";
import { AnalyticsPanel } from "./AnalyticsPanel";
import { analyticsAxisTick, analyticsTooltipStyle } from "./chartStyles";

export interface OrderStatusData {
  status: string;
  count: number;
  color: string;
}

interface OrderStatusChartProps {
  data: OrderStatusData[];
}

export function OrderStatusChart({ data }: OrderStatusChartProps) {
  const hasData = data.some((item) => item.count > 0);

  return (
    <AnalyticsPanel
      title="Orders by status"
      description="Current distribution across order statuses"
    >
      <div className="h-65 w-full">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data.filter((item) => item.count > 0)}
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

              <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={22}>
                {data
                  .filter((item) => item.count > 0)
                  .map((entry) => (
                    <Cell key={entry.status} fill={entry.color} />
                  ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <AnalyticsEmptyState message="No orders found for this period." />
        )}
      </div>
    </AnalyticsPanel>
  );
}
