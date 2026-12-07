"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useDashboard } from "../useDashboard";

export function OrderMixChart() {
  const { data, isLoading, isError, refetch } = useDashboard();

  const orderMix = data?.orderMix ?? [];
  const totalShare = orderMix.reduce(
    (total, channel) => total + channel.value,
    0,
  );

  return (
    <section
      className="grid grid-cols-2 items-center rounded-xl border p-4 shadow-(--shadow) sm:p-5 lg:block"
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

      {isLoading ? (
        <div
          className="col-span-2 flex h-40 items-center justify-center text-xs sm:h-47.5"
          style={{ color: "var(--text-muted)" }}
        >
          Loading order channels...
        </div>
      ) : isError ? (
        <div className="col-span-2 flex h-40 flex-col items-center justify-center gap-2 sm:h-47.5">
          <p className="m-0 text-xs" style={{ color: "var(--text-secondary)" }}>
            Unable to load order channels.
          </p>
          <button
            className="text-xs font-bold"
            style={{ color: "var(--accent)" }}
            onClick={() => refetch()}
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <div className="relative mx-auto my-0 h-40 w-full max-w-65 sm:my-2 sm:h-47.5">
            {totalShare > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={orderMix}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={58}
                    outerRadius={78}
                    paddingAngle={4}
                    stroke="none"
                  >
                    {orderMix.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, "Share"]} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div
                className="flex h-full items-center justify-center"
                style={{ color: "var(--text-muted)" }}
              >
                <span className="text-xs">No orders yet</span>
              </div>
            )}

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <strong
                className="text-[22px] font-extrabold"
                style={{ fontFamily: "Manrope, sans-serif" }}
              >
                {totalShare > 0 ? "100%" : "0%"}
              </strong>
              <span
                className="text-[10px]"
                style={{ color: "var(--text-muted)" }}
              >
                Orders
              </span>
            </div>
          </div>

          <div className="grid gap-2 px-2 pb-2 lg:gap-3">
            {orderMix.map((entry) => (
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
        </>
      )}
    </section>
  );
}
