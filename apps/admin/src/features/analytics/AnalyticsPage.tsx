"use client";

import { useState } from "react";
import {
  Activity,
  BarChart3,
  CalendarDays,
  DollarSign,
  ShoppingBag,
  Users,
} from "lucide-react";
import { AnalyticsMetricCard } from "./components/AnalyticsMetricCard";
import { CategoryRevenueChart } from "./components/CategoryRevenueChart";
import { OrderChannelsChart } from "./components/OrderChannelsChart";
import { OrderStatusChart } from "./components/OrderStatusChart";
import { PeakOrderingHours } from "./components/PeakOrderingHours";
import { ReservationActivityChart } from "./components/ReservationActivityChart";
import { RevenuePerformanceChart } from "./components/RevenuePerformanceChart";
import { TopSellingItemsChart } from "./components/TopSellingItemsChart";
import { useAnalytics } from "./useAnalytics";
import type { AnalyticsPeriod } from "./apiAnalytics";
import { formatCurrency } from "@/lib/utils/formatCurrency";

export function AnalyticsPage() {
  const [period, setPeriod] = useState<AnalyticsPeriod>("30d");
  const { data, isPending, isError, error, refetch } = useAnalytics(period);

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Page heading */}
      <div className="mb-2 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <div
            className="mb-2 text-[10px] font-bold tracking-[.11em]"
            style={{ color: "var(--text-muted)" }}
          >
            PERFORMANCE OVERVIEW
          </div>

          <h1
            className="m-0 text-xl font-extrabold tracking-tight sm:text-2xl"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            Analytics
          </h1>

          <p
            className="mb-0 mt-1.5 text-[11px] sm:text-[13px]"
            style={{ color: "var(--text-secondary)" }}
          >
            Explore sales, orders, products and restaurant activity.
          </p>
        </div>

        <label
          className="flex items-center gap-2 self-start rounded-lg border px-3 py-2 sm:self-auto"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
        >
          <CalendarDays size={15} />

          <span className="sr-only">Analytics date range</span>

          <select
            value={period}
            onChange={(event) =>
              setPeriod(event.target.value as AnalyticsPeriod)
            }
            className="min-w-28 border-0 bg-transparent text-xs font-semibold outline-none"
            aria-label="Analytics date range"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="12m">Last 12 months</option>
          </select>
        </label>
      </div>

      {isPending && (
        <div
          className="rounded-xl border p-6 text-center text-sm"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
        >
          Loading analytics...
        </div>
      )}

      {isError && (
        <div
          className="rounded-xl border p-5"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <p
            className="mb-2 text-sm font-semibold"
            style={{ color: "var(--red)" }}
          >
            Unable to load analytics
          </p>

          <p
            className="mb-4 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            {error instanceof Error
              ? error.message
              : "Something went wrong while loading analytics."}
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className="rounded-lg px-3 py-2 text-xs font-semibold"
            style={{
              background: "var(--accent)",
              color: "white",
            }}
          >
            Try again
          </button>
        </div>
      )}

      {data && (
        <>
          {/* Summary cards */}
          <div className="grid grid-cols-2 gap-2 sm:gap-4 xl:grid-cols-4">
            <AnalyticsMetricCard
              label="Gross revenue"
              value={formatCurrency(data.metrics.revenue.value)}
              change={data.metrics.revenue.change}
              positive={data.metrics.revenue.positive}
              icon={DollarSign}
              note="Compared with previous period"
            />

            <AnalyticsMetricCard
              label="Total orders"
              value={data.metrics.orders.value.toLocaleString("en-US")}
              change={data.metrics.orders.change}
              positive={data.metrics.orders.positive}
              icon={ShoppingBag}
              note="Compared with previous period"
            />

            <AnalyticsMetricCard
              label="Average order value"
              value={formatCurrency(data.metrics.averageOrderValue.value)}
              change={data.metrics.averageOrderValue.change}
              positive={data.metrics.averageOrderValue.positive}
              icon={BarChart3}
              note="Compared with previous period"
            />

            <AnalyticsMetricCard
              label="Returning customers"
              value={`${data.metrics.returningCustomers.value.toFixed(1)}%`}
              change={data.metrics.returningCustomers.change}
              positive={data.metrics.returningCustomers.positive}
              icon={Users}
              note="Share of repeat customers"
            />
          </div>

          {/* Revenue and order channels */}
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.9fr)]">
            <RevenuePerformanceChart data={data.revenuePerformance} />
            <OrderChannelsChart data={data.orderChannels} />
          </div>

          {/* Order status and category revenue */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <OrderStatusChart data={data.orderStatuses} />
            <CategoryRevenueChart data={data.categoryRevenue} />
          </div>

          {/* Top products and reservations */}
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <TopSellingItemsChart data={data.topSellingItems} />
            <ReservationActivityChart data={data.reservationActivity} />
          </div>

          {/* Peak ordering hours */}
          <PeakOrderingHours data={data.peakOrderingHours} />

          {/* Reporting note */}
          <div
            className="flex items-start gap-2 rounded-xl border px-3.5 py-3 text-[11px] leading-5 shadow-(--shadow)"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text-muted)",
            }}
          >
            <Activity size={14} className="mt-0.5 shrink-0" />

            <p className="m-0">
              Cancelled orders are excluded from revenue, order volume, channel
              mix and menu performance. The order status chart includes all
              statuses.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
