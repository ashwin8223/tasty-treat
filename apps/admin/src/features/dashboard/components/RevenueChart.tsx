"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Select, type SelectOption } from "@/components/ui/Select";
import { formatCurrency } from "@/lib/utils/formatCurrency";

import type { RevenuePeriod, RevenuePoint } from "../types";

type RevenueChartProps = {
  data: RevenuePoint[];
  period: RevenuePeriod;
  onPeriodChange: (period: RevenuePeriod) => void;
};

const periodOptions = [
  { label: "Last 7 days", value: 7 },
  { label: "Last 30 days", value: 30 },
  { label: "Last 90 days", value: 90 },
] as const satisfies {
  label: string;
  value: RevenuePeriod;
}[];

const periodSelectOptions: SelectOption<string>[] = periodOptions.map(
  ({ label, value }) => ({
    label,
    value: String(value),
  }),
);

function isRevenuePeriod(value: number): value is RevenuePeriod {
  return periodOptions.some((option) => option.value === value);
}

export function RevenueChart({
  data,
  period,
  onPeriodChange,
}: RevenueChartProps) {
  function handlePeriodChange(value: string) {
    const selectedPeriod = Number(value);

    if (isRevenuePeriod(selectedPeriod)) {
      onPeriodChange(selectedPeriod);
    }
  }

  return (
    <section
      className="rounded-xl border p-4 shadow-(--shadow) sm:p-5"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2
            className="m-0 text-sm font-bold"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            Revenue overview
          </h2>

          <p
            className="mb-0 mt-1 text-[11px]"
            style={{ color: "var(--text-muted)" }}
          >
            Daily revenue for the last {period} days
          </p>
        </div>

        <Select
          value={String(period)}
          options={periodSelectOptions}
          onChange={handlePeriodChange}
          ariaLabel="Revenue period"
          className="w-36"
        />
      </div>

      <div
        className="mt-4.5 flex items-center gap-1.5 text-[10px]"
        style={{ color: "var(--text-secondary)" }}
      >
        <i
          aria-hidden="true"
          className="h-1.75 w-1.75 rounded-full"
          style={{ background: "#e8794a" }}
        />
        Revenue
      </div>

      <div className="mt-2 h-52.5 sm:h-58.75">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 12, right: 12, left: -12, bottom: 0 }}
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
              tick={{ fill: "var(--text-muted)", fontSize: 12 }}
              dy={10}
              interval={period === 90 ? 6 : period === 30 ? 2 : 0}
            />

            <YAxis
              tickFormatter={formatCurrency}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--text-muted)", fontSize: 12 }}
            />

            <Tooltip
              formatter={(value) => [formatCurrency(Number(value)), "Revenue"]}
              contentStyle={{
                background: "var(--surface-elevated)",
                border: "1px solid var(--border)",
                borderRadius: 10,
                color: "var(--text-primary)",
              }}
            />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#e8794a"
              strokeWidth={3}
              dot={
                period === 7 ? { r: 4, fill: "#e8794a", strokeWidth: 0 } : false
              }
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
