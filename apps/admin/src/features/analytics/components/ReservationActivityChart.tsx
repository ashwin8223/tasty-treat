import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CalendarDays } from "lucide-react";
import { AnalyticsEmptyState } from "./AnalyticsEmptyState";
import { AnalyticsPanel } from "./AnalyticsPanel";
import { analyticsAxisTick, analyticsTooltipStyle } from "./chartStyles";

export interface ReservationActivityData {
  day: string;
  reservations: number;
}

interface ReservationActivityChartProps {
  data: ReservationActivityData[];
}

export function ReservationActivityChart({
  data,
}: ReservationActivityChartProps) {
  const totalReservations = data.reduce(
    (total, item) => total + item.reservations,
    0,
  );

  return (
    <AnalyticsPanel
      title="Reservation activity"
      description="Reservations received during the selected period"
    >
      <div
        className="mb-3 flex items-center gap-2 text-xs"
        style={{ color: "var(--text-secondary)" }}
      >
        <CalendarDays size={14} />

        <strong className="text-base" style={{ color: "var(--text-primary)" }}>
          {totalReservations.toLocaleString("en-US")}
        </strong>

        <span>reservations in selected period</span>
      </div>

      <div className="h-55 w-full">
        {totalReservations > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 8, right: 6, left: -16, bottom: 0 }}
            >
              <CartesianGrid
                stroke="var(--border-subtle)"
                strokeDasharray="4 5"
                vertical={false}
              />

              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={analyticsAxisTick}
                dy={8}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={analyticsAxisTick}
              />

              <Tooltip
                contentStyle={analyticsTooltipStyle}
                formatter={(value) => [Number(value), "Reservations"]}
              />

              <Area
                type="monotone"
                dataKey="reservations"
                stroke="#35a783"
                strokeWidth={2.5}
                fill="#35a783"
                fillOpacity={0.12}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <AnalyticsEmptyState message="No reservations found for this period." />
        )}
      </div>
    </AnalyticsPanel>
  );
}
