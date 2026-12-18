"use client";

import { useState } from "react";
import {
  Activity,
  BarChart3,
  DollarSign,
  ShoppingBag,
  Users,
} from "lucide-react";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Select } from "@/components/ui/Select";
import { formatCurrency } from "@/lib/utils/formatCurrency";

import { AnalyticsMetricCard } from "./components/AnalyticsMetricCard";
import { CategoryRevenueChart } from "./components/CategoryRevenueChart";
import { CustomerFeedback } from "./components/CustomerFeedback";
import { OrderChannelsChart } from "./components/OrderChannelsChart";
import { OrderStatusChart } from "./components/OrderStatusChart";
import { PeakOrderingHours } from "./components/PeakOrderingHours";
import { ReservationActivityChart } from "./components/ReservationActivityChart";
import { RevenuePerformanceChart } from "./components/RevenuePerformanceChart";
import { TopSellingItemsChart } from "./components/TopSellingItemsChart";
import { useAnalytics } from "./hooks/useAnalytics";

import type { AnalyticsPeriod } from "./types";

const ANALYTICS_PERIODS = [
  "7d",
  "30d",
  "90d",
  "12m",
] as const satisfies readonly AnalyticsPeriod[];

const analyticsPeriodOptions = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "12m", label: "Last 12 months" },
] satisfies { value: AnalyticsPeriod; label: string }[];

function isAnalyticsPeriod(value: string): value is AnalyticsPeriod {
  return ANALYTICS_PERIODS.some((period) => period === value);
}

export function AnalyticsPage() {
  const [period, setPeriod] = useState<AnalyticsPeriod>("30d");

  const { data, isPending, isError, error, refetch } = useAnalytics(period);

  function handlePeriodChange(value: string) {
    if (isAnalyticsPeriod(value)) {
      setPeriod(value);
    }
  }

  return (
    <div className="space-y-4 sm:space-y-5">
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

        <Select
          value={period}
          options={analyticsPeriodOptions}
          onChange={handlePeriodChange}
          ariaLabel="Filter analytics by date range"
          className="w-full sm:w-40"
        />
      </div>

      {isPending && (
        <div
          className="flex min-h-48 items-center justify-center rounded-xl border"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <LoadingSpinner size="lg" label="Loading analytics..." />
        </div>
      )}

      {isError && (
        <div
          role="alert"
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

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.9fr)]">
            <RevenuePerformanceChart data={data.revenuePerformance} />
            <OrderChannelsChart data={data.orderChannels} />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <OrderStatusChart data={data.orderStatuses} />
            <CategoryRevenueChart data={data.categoryRevenue} />
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <TopSellingItemsChart data={data.topSellingItems} />
            <ReservationActivityChart data={data.reservationActivity} />
          </div>

          <PeakOrderingHours data={data.peakOrderingHours} />

          <CustomerFeedback data={data.customerFeedback} />

          <div
            className="flex items-start gap-2 rounded-xl border px-3.5 py-3 text-[11px] leading-5 shadow-(--shadow)"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text-muted)",
            }}
          >
            <Activity
              size={14}
              className="mt-0.5 shrink-0"
              aria-hidden="true"
            />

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
