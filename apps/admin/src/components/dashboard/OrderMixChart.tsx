"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { orderMixData } from "../../data/mockData";

export function OrderMixChart() {
  return (
    <section
      className="grid grid-cols-2 items-center rounded-xl border p-4 shadow-[var(--shadow)] sm:p-5 lg:block"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <div className="col-span-2">
        <h2
          className="m-0 text-sm font-bold"
          style={{ fontFamily: "Manrope, sans-serif" }}
        >
          Orders by channel
        </h2>
        <p
          className="mb-0 mt-1 text-[11px]"
          style={{ color: "var(--text-muted)" }}
        >
          How customers place their orders
        </p>
      </div>
      <div className="relative mx-auto my-0 h-40 w-full max-w-[260px] sm:my-2 sm:h-[190px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={orderMixData}
              dataKey="value"
              nameKey="name"
              innerRadius={58}
              outerRadius={78}
              paddingAngle={4}
              stroke="none"
            >
              {orderMixData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [`${value}%`, "Share"]} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <strong
            className="text-[22px] font-extrabold"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            100%
          </strong>
          <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
            Orders
          </span>
        </div>
      </div>
      <div className="grid gap-2 px-2 pb-2 lg:gap-3">
        {orderMixData.map((entry) => (
          <div
            className="flex items-center justify-between text-[11px]"
            key={entry.name}
          >
            <span
              className="flex items-center gap-2"
              style={{ color: "var(--text-secondary)" }}
            >
              <i
                className="h-2 w-2 rounded"
                style={{ background: entry.color }}
              />
              {entry.name}
            </span>
            <strong>{entry.value}%</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
