"use client";

import { useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { formatCurrency } from "@/lib/utils/formatCurrency";

import { useDashboardRevenue } from "../useDashboard";
import type { RevenuePeriod } from "../types";

const periodOptions = [
  { label: "Last 7 days", value: 7 },
  { label: "Last 30 days", value: 30 },
  { label: "Last 90 days", value: 90 },
] as const satisfies {
  label: string;
  value: RevenuePeriod;
}[];

function isRevenuePeriod(value: number): value is RevenuePeriod {
  return periodOptions.some((option) => option.value === value);
}

export function RevenueChart() {
  const [period, setPeriod] = useState<RevenuePeriod>(7);

  const { data, isLoading, isError, refetch } = useDashboardRevenue(period);

  function handlePeriodChange(value: string) {
    const selectedPeriod = Number(value);

    if (isRevenuePeriod(selectedPeriod)) {
      setPeriod(selectedPeriod);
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

        <select
          className="rounded-md border px-2 py-1.5 text-[11px] outline-none"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
          value={period}
          onChange={(event) => handlePeriodChange(event.target.value)}
          aria-label="Revenue period"
        >
          {periodOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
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
        {isLoading ? (
          <div
            role="status"
            aria-live="polite"
            className="flex h-full items-center justify-center text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            Loading revenue...
          </div>
        ) : isError ? (
          <div
            role="alert"
            className="flex h-full flex-col items-center justify-center gap-2"
          >
            <p
              className="m-0 text-xs"
              style={{ color: "var(--text-secondary)" }}
            >
              Unable to load revenue data.
            </p>

            <button
              type="button"
              className="text-xs font-bold"
              style={{ color: "var(--accent)" }}
              onClick={() => refetch()}
            >
              Try again
            </button>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data ?? []}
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
                formatter={(value) => [
                  formatCurrency(Number(value)),
                  "Revenue",
                ]}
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
                  period === 7
                    ? { r: 4, fill: "#e8794a", strokeWidth: 0 }
                    : false
                }
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
