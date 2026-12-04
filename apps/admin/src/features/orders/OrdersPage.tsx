"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Clock3,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { formatCurrency, recentOrders } from "../../data/mockData";
import { StatusBadge } from "./StatusBadge";

const statusOptions = [
  "All",
  "Pending",
  "Preparing",
  "On the way",
  "Completed",
  "Cancelled",
] as const;

export function OrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<(typeof statusOptions)[number]>("All");

  const filteredOrders = useMemo(() => {
    return recentOrders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.customer.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const totalOrders = recentOrders.length;

  const pendingOrders = recentOrders.filter(
    (order) => order.status === "Pending",
  ).length;

  const preparingOrders = recentOrders.filter(
    (order) => order.status === "Preparing",
  ).length;

  const completedOrders = recentOrders.filter(
    (order) => order.status === "Completed",
  ).length;

  const summaryCards = [
    {
      label: "Total orders",
      value: totalOrders,
      icon: ShoppingBag,
      description: "Orders in sample data",
    },
    {
      label: "Pending orders",
      value: pendingOrders,
      icon: Clock3,
      description: "Awaiting preparation",
    },
    {
      label: "Preparing",
      value: preparingOrders,
      icon: ShoppingBag,
      description: "Currently being prepared",
    },
    {
      label: "Completed",
      value: completedOrders,
      icon: CheckCircle2,
      description: "Successfully completed",
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h2
          className="m-0 text-xl font-extrabold tracking-tight sm:text-2xl"
          style={{ fontFamily: "Manrope, sans-serif" }}
        >
          Order management
        </h2>

        <p
          className="mb-0 mt-1.5 text-[11px] sm:text-[13px]"
          style={{ color: "var(--text-secondary)" }}
        >
          Review orders and monitor their fulfilment progress.
        </p>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="rounded-xl border p-4 shadow-(--shadow)"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-[11px] font-semibold"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {card.label}
                </span>

                <Icon size={18} style={{ color: "var(--accent)" }} />
              </div>

              <div className="mt-3 text-2xl font-extrabold">{card.value}</div>

              <p
                className="mb-0 mt-1 text-[10px]"
                style={{ color: "var(--text-muted)" }}
              >
                {card.description}
              </p>
            </div>
          );
        })}
      </div>

      <section
        className="overflow-hidden rounded-xl border shadow-(--shadow)"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div
          className="flex flex-col justify-between gap-3 border-b p-4 sm:flex-row sm:items-center sm:p-5"
          style={{ borderColor: "var(--border)" }}
        >
          <div>
            <h3 className="m-0 text-sm font-bold">All orders</h3>

            <p
              className="mb-0 mt-1 text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              {filteredOrders.length} of {totalOrders} sample orders
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div
              className="flex h-10 min-w-0 items-center gap-2 rounded-lg border px-3 sm:w-57.5"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
                color: "var(--text-muted)",
              }}
            >
              <Search size={16} />

              <input
                className="w-full bg-transparent text-xs outline-none"
                style={{ color: "var(--text-primary)" }}
                placeholder="Search order or customer..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <select
              className="h-10 rounded-lg border px-3 text-xs outline-none"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(
                  event.target.value as (typeof statusOptions)[number],
                )
              }
              aria-label="Filter orders by status"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status === "All" ? "All statuses" : status}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-[11px]">
            <thead>
              <tr>
                {["Order", "Customer", "Order type", "Amount", "Status"].map(
                  (heading) => (
                    <th
                      key={heading}
                      className="border-b px-4 py-3 text-[9px] font-bold uppercase tracking-wider sm:px-5"
                      style={{
                        color: "var(--text-muted)",
                        borderColor: "var(--border)",
                      }}
                    >
                      {heading}
                    </th>
                  ),
                )}
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td
                    className="border-b px-4 py-4 font-bold sm:px-5"
                    style={{
                      color: "var(--accent)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    {order.id}
                  </td>

                  <td
                    className="border-b px-4 py-4 sm:px-5"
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
                    className="border-b px-4 py-4 sm:px-5"
                    style={{
                      color: "var(--text-secondary)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    {order.method}
                  </td>

                  <td
                    className="border-b px-4 py-4 font-bold sm:px-5"
                    style={{
                      color: "var(--text-primary)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    {formatCurrency(order.amount)}
                  </td>

                  <td
                    className="border-b px-4 py-4 sm:px-5"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <StatusBadge status={order.status} />
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center">
                    <div className="flex flex-col items-center">
                      <XCircle
                        size={25}
                        style={{ color: "var(--text-muted)" }}
                      />

                      <p className="mb-0 mt-3 text-xs font-semibold">
                        No orders found
                      </p>

                      <p
                        className="mb-0 mt-1 text-[10px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        Try changing your search or status filter.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div
          className="border-t px-4 py-3 text-[10px] sm:px-5"
          style={{
            borderColor: "var(--border)",
            color: "var(--text-muted)",
          }}
        >
          Demo data · Orders are not connected to Supabase.
        </div>
      </section>
    </div>
  );
}
