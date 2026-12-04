"use client";

import { formatCurrency, revenueData } from "@/data/mockData";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const money = (value: number) => formatCurrency(value);

export function RevenueChart() {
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
            Daily revenue performance for this week
          </p>
        </div>

        <select
          className="rounded-md border px-2 py-1.5 text-[11px] outline-none"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
          defaultValue="7days"
          aria-label="Revenue period"
        >
          <option value="7days">Last 7 days</option>
          <option value="30days">Last 30 days</option>
          <option value="90days">Last 90 days</option>
        </select>
      </div>

      <div
        className="mt-4.5 flex items-center gap-1.5 text-[10px]"
        style={{ color: "var(--text-secondary)" }}
      >
        <i
          className="h-1.75 w-1.75 rounded-full"
          style={{ background: "#e8794a" }}
        />{" "}
        Revenue
      </div>

      <div className="mt-2 h-52.5 sm:h-58.75">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={revenueData}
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
            />

            <YAxis
              tickFormatter={money}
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
              dot={{ r: 4, fill: "#e8794a", strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
