import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { TopSellingItemData } from "../types";
import { AnalyticsEmptyState } from "./AnalyticsEmptyState";
import { AnalyticsPanel } from "./AnalyticsPanel";
import { analyticsAxisTick, analyticsTooltipStyle } from "./chartStyles";

type TopSellingItemsChartProps = {
  data: TopSellingItemData[];
};

export function TopSellingItemsChart({ data }: TopSellingItemsChartProps) {
  const chartData = data.filter((item) => item.sold > 0);

  return (
    <AnalyticsPanel
      title="Top-selling menu items"
      description="Best-performing products by units sold"
      action={
        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
          Top 5 items
        </span>
      }
    >
      <div className="h-65 w-full">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 2, right: 14, left: 10, bottom: 2 }}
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
                dataKey="name"
                width={142}
                axisLine={false}
                tickLine={false}
                tick={analyticsAxisTick}
              />

              <Tooltip
                contentStyle={analyticsTooltipStyle}
                formatter={(value) => [
                  Number(value).toLocaleString("en-US"),
                  "Units sold",
                ]}
              />

              <Bar
                dataKey="sold"
                fill="#6687df"
                radius={[0, 6, 6, 0]}
                barSize={20}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <AnalyticsEmptyState message="No menu item sales available." />
        )}
      </div>
    </AnalyticsPanel>
  );
}
