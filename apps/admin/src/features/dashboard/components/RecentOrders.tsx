"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { formatCurrency } from "@/lib/utils/formatCurrency";
import { StatusBadge } from "@/features/orders/StatusBadge";

import { useDashboard } from "../useDashboard";

const tableHeadings = ["Order", "Customer", "Type", "Amount", "Status"];

export function RecentOrders() {
  const { data, isLoading, isError, refetch } = useDashboard();

  const recentOrders = data?.recentOrders ?? [];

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
            Recent orders
          </h2>

          <p
            className="mb-0 mt-1 text-[11px]"
            style={{ color: "var(--text-muted)" }}
          >
            Latest activity from your restaurant
          </p>
        </div>

        <Link
          className="inline-flex items-center gap-1 text-[11px] font-bold"
          style={{ color: "var(--accent)" }}
          href="/orders"
        >
          View all
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>

      {isLoading ? (
        <div
          role="status"
          aria-live="polite"
          className="flex h-40 items-center justify-center text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          Loading recent orders...
        </div>
      ) : isError ? (
        <div
          role="alert"
          className="flex h-40 flex-col items-center justify-center gap-2"
        >
          <p className="m-0 text-xs" style={{ color: "var(--text-secondary)" }}>
            Unable to load recent orders.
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
      ) : recentOrders.length === 0 ? (
        <div
          className="flex h-40 items-center justify-center text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          No orders found.
        </div>
      ) : (
        <div className="-mx-1 -mb-1 mt-4 overflow-auto">
          <table className="w-full border-collapse text-left text-[11px]">
            <thead>
              <tr>
                {tableHeadings.map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="border-b px-2 py-2.5 text-[9px] font-bold uppercase tracking-wider"
                    style={{
                      color: "var(--text-muted)",
                      borderColor: "var(--border)",
                    }}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td
                    className="border-b px-2 py-3 font-bold"
                    style={{
                      color: "var(--accent)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    {order.id}
                  </td>

                  <td
                    className="border-b px-2 py-3"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <strong
                      className="block text-[11px]"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {order.customer}
                    </strong>

                    <span
                      className="mt-1 block text-[9px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {order.date}
                    </span>
                  </td>

                  <td
                    className="border-b px-2 py-3"
                    style={{
                      color: "var(--text-secondary)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    {order.method}
                  </td>

                  <td
                    className="border-b px-2 py-3 font-bold"
                    style={{
                      color: "var(--text-primary)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    {formatCurrency(order.amount)}
                  </td>

                  <td
                    className="border-b px-2 py-3"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <StatusBadge status={order.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
