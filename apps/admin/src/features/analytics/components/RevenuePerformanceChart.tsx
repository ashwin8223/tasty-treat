import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { RevenuePerformancePoint } from "../types";
import { formatCurrency } from "@/lib/utils/formatCurrency";
import { AnalyticsEmptyState } from "./AnalyticsEmptyState";
import { AnalyticsPanel } from "./AnalyticsPanel";
import { analyticsAxisTick, analyticsTooltipStyle } from "./chartStyles";

type RevenuePerformanceChartProps = {
  data: RevenuePerformancePoint[];
};

export function RevenuePerformanceChart({
  data,
}: RevenuePerformanceChartProps) {
  const hasData = data.some((point) => point.orders > 0);

  return (
    <AnalyticsPanel
      title="Revenue performance"
      description="Revenue generated during the selected period"
    >
      <div
        className="mb-2 flex flex-wrap items-center gap-4 text-[10px]"
        style={{ color: "var(--text-secondary)" }}
      >
        <span className="inline-flex items-center gap-2">
          <i
            aria-hidden="true"
            className="h-2 w-2 rounded-full"
            style={{ background: "var(--accent)" }}
          />
          Revenue
        </span>

        <span className="inline-flex items-center gap-2">
          <i
            aria-hidden="true"
            className="h-2 w-2 rounded-full"
            style={{ background: "#6687df" }}
          />
          Orders
        </span>
      </div>

      <div className="h-52.5 w-full sm:h-58.75">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={data}
              margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
            >
              <CartesianGrid
                stroke="var(--border-subtle)"
                strokeDasharray="4 5"
                vertical={false}
              />

              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={analyticsAxisTick}
                dy={10}
              />

              <YAxis
                yAxisId="revenue"
                axisLine={false}
                tickLine={false}
                tick={analyticsAxisTick}
                tickFormatter={(value) => formatCurrency(Number(value))}
              />

              <YAxis yAxisId="orders" orientation="right" hide />

              <Tooltip
                contentStyle={analyticsTooltipStyle}
                formatter={(value, name) => [
                  name === "revenue"
                    ? formatCurrency(Number(value))
                    : Number(value),
                  name === "revenue" ? "Revenue" : "Orders",
                ]}
              />

              <Area
                yAxisId="revenue"
                type="monotone"
                dataKey="revenue"
                stroke="var(--accent)"
                strokeWidth={2.5}
                fill="var(--accent)"
                fillOpacity={0.12}
                activeDot={{ r: 5, strokeWidth: 0 }}
              />

              <Line
                yAxisId="orders"
                type="monotone"
                dataKey="orders"
                stroke="#6687df"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        ) : (
          <AnalyticsEmptyState />
        )}
      </div>
    </AnalyticsPanel>
  );
}
