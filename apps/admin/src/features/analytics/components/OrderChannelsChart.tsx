import { Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { OrderChannelData } from "../types";
import { AnalyticsEmptyState } from "./AnalyticsEmptyState";
import { AnalyticsPanel } from "./AnalyticsPanel";
import { analyticsTooltipStyle } from "./chartStyles";

type OrderChannelsChartProps = {
  data: OrderChannelData[];
};

export function OrderChannelsChart({ data }: OrderChannelsChartProps) {
  const visibleChannels = data
    .filter((item) => item.value > 0)
    .map((channel) => ({
      ...channel,
      fill: channel.color,
    }));

  const total = visibleChannels.reduce((sum, item) => sum + item.value, 0);

  return (
    <AnalyticsPanel
      title="Order channels"
      description="How customers place their orders"
    >
      {total > 0 ? (
        <>
          <div className="relative mx-auto h-55 max-w-70">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={visibleChannels}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={66}
                  outerRadius={91}
                  paddingAngle={3}
                  stroke="none"
                />

                <Tooltip
                  contentStyle={analyticsTooltipStyle}
                  formatter={(value) => [`${value}%`, "Share"]}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <strong
                className="text-2xl font-extrabold"
                style={{ fontFamily: "Manrope, sans-serif" }}
              >
                100%
              </strong>

              <span
                className="text-[10px]"
                style={{ color: "var(--text-muted)" }}
              >
                Order mix
              </span>
            </div>
          </div>

          <div className="space-y-3">
            {visibleChannels.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between text-xs"
              >
                <span
                  className="flex items-center gap-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <i
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: item.color }}
                  />
                  {item.name}
                </span>

                <strong>{item.value}%</strong>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="h-55">
          <AnalyticsEmptyState message="No order channel data available." />
        </div>
      )}
    </AnalyticsPanel>
  );
}
