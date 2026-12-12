"use client";

import { useState } from "react";
import { CalendarCheck, DollarSign, ShoppingBag, Users } from "lucide-react";
import { useRouter } from "next/navigation";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { StatCard } from "@/components/ui/StatCard";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";
import { formatCurrency } from "@/lib/utils/formatCurrency";

import { OrderMixChart } from "./components/OrderMixChart";
import { RecentOrders } from "./components/RecentOrders";
import { RevenueChart } from "./components/RevenueChart";
import { TopItems } from "./components/TopItems";
import { useDashboard, useDashboardRevenue } from "./hooks/useDashboard";

import type { RevenuePeriod } from "./types";

export function DashboardPage() {
  const router = useRouter();

  const [period, setPeriod] = useState<RevenuePeriod>(7);

  const { data: user } = useCurrentUser();

  const dashboardQuery = useDashboard();
  const revenueQuery = useDashboardRevenue(period);

  const { data: dashboardData } = dashboardQuery;
  const { data: revenueData } = revenueQuery;

  const isLoading = dashboardQuery.isLoading || revenueQuery.isLoading;
  const isError = dashboardQuery.isError || revenueQuery.isError;

  function handleRetry() {
    void Promise.all([dashboardQuery.refetch(), revenueQuery.refetch()]);
  }

  const metadata = user?.user_metadata;

  const adminName =
    (typeof metadata?.full_name === "string" && metadata.full_name.trim()) ||
    (typeof metadata?.name === "string" && metadata.name.trim()) ||
    (user?.email ? user.email.split("@")[0] : "Admin");

  const formattedDate = new Date()
    .toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    })
    .toUpperCase();

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <div
            className="mb-2 text-[10px] font-bold tracking-[.11em]"
            style={{ color: "var(--text-muted)" }}
          >
            {formattedDate}
          </div>

          <h2
            className="m-0 text-xl font-extrabold tracking-tight sm:text-2xl"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            Welcome, {adminName}{" "}
            <span style={{ color: "var(--accent)" }}>✦</span>
          </h2>

          <p
            className="mb-0 mt-1.5 text-[11px] sm:text-[13px]"
            style={{ color: "var(--text-secondary)" }}
          >
            Here&apos;s your restaurant&apos;s performance at a glance.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg px-3 py-2.5 text-[11px] font-bold text-white sm:px-3.5 sm:text-xs"
          style={{ background: "var(--accent)" }}
          onClick={() => router.push("/orders")}
        >
          View orders
        </button>
      </div>

      {isLoading ? (
        <div
          className="flex min-h-80 items-center justify-center rounded-xl border"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <LoadingSpinner size="lg" label="Loading dashboard..." />
        </div>
      ) : isError ? (
        <div
          role="alert"
          className="flex flex-col items-start gap-3 rounded-xl border p-5 sm:flex-row sm:items-center sm:justify-between"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <p className="m-0 text-xs" style={{ color: "var(--text-secondary)" }}>
            Unable to load dashboard data. Please try again.
          </p>

          <button
            type="button"
            className="rounded-lg px-3 py-2 text-xs font-bold text-white"
            style={{ background: "var(--accent)" }}
            onClick={handleRetry}
          >
            Retry
          </button>
        </div>
      ) : dashboardData && revenueData ? (
        <>
          <div className="mb-4 grid grid-cols-2 gap-2 sm:gap-4 xl:grid-cols-4">
            <StatCard
              label="Revenue (7 days)"
              value={formatCurrency(dashboardData.stats.revenue)}
              change={dashboardData.stats.revenueChange}
              positive={dashboardData.stats.revenuePositive}
              icon={DollarSign}
            />

            <StatCard
              label="Orders (7 days)"
              value={String(dashboardData.stats.orders)}
              change={dashboardData.stats.ordersChange}
              positive={dashboardData.stats.ordersPositive}
              icon={ShoppingBag}
            />

            <StatCard
              label="Reservations (7 days)"
              value={String(dashboardData.stats.reservations)}
              change={dashboardData.stats.reservationsChange}
              positive={dashboardData.stats.reservationsPositive}
              icon={CalendarCheck}
            />

            <StatCard
              label="New customers (7 days)"
              value={String(dashboardData.stats.customers)}
              change={dashboardData.stats.customersChange}
              positive={dashboardData.stats.customersPositive}
              icon={Users}
            />
          </div>

          <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.8fr)_minmax(270px,1fr)]">
            <RevenueChart
              data={revenueData}
              period={period}
              onPeriodChange={setPeriod}
            />

            <OrderMixChart orderMix={dashboardData.orderMix} />
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,1fr)]">
            <RecentOrders orders={dashboardData.recentOrders} />
            <TopItems items={dashboardData.topItems} />
          </div>
        </>
      ) : null}
    </div>
  );
}
