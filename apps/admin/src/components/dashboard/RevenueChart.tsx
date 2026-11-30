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
import { revenueData } from "../../data/mockData";

const money = (value: number) => `₹${(value / 1000).toFixed(0)}k`;

export function RevenueChart() {
  return (
    <section
      className="rounded-xl border p-4 shadow-[var(--shadow)] sm:p-5"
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
        className="mt-[18px] flex items-center gap-1.5 text-[10px]"
        style={{ color: "var(--text-secondary)" }}
      >
        <i
          className="h-[7px] w-[7px] rounded-full"
          style={{ background: "#e8794a" }}
        />{" "}
        Revenue
      </div>
      <div className="mt-2 h-[210px] sm:h-[235px]">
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
              formatter={(value) => [
                `₹${Number(value).toLocaleString("en-IN")}`,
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
              dot={{ r: 4, fill: "#e8794a", strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
