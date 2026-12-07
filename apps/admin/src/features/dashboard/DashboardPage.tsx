"use client";

import { CalendarCheck, DollarSign, ShoppingBag, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { StatCard } from "../../components/ui/StatCard";
import { RevenueChart } from "./components/RevenueChart";
import { OrderMixChart } from "./components/OrderMixChart";
import { RecentOrders } from "./components/RecentOrders";
import { TopItems } from "./components/TopItems";
import { useDashboard } from "./useDashboard";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);

export function DashboardPage() {
  const router = useRouter();
  const { data, isLoading, isError, refetch } = useDashboard();

  const stats = data?.stats;

  const today = new Date();
  const greeting =
    today.getHours() < 12
      ? "Good morning"
      : today.getHours() < 18
        ? "Good afternoon"
        : "Good evening";

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <div
            className="mb-2 text-[10px] font-bold tracking-[.11em]"
            style={{ color: "var(--text-muted)" }}
          >
            {today
              .toLocaleDateString("en-US", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })
              .toUpperCase()}
          </div>

          <h2
            className="m-0 text-xl font-extrabold tracking-tight sm:text-2xl"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            {greeting}, Owner <span style={{ color: "var(--accent)" }}>✦</span>
          </h2>

          <p
            className="mb-0 mt-1.5 text-[11px] sm:text-[13px]"
            style={{ color: "var(--text-secondary)" }}
          >
            Here&apos;s your restaurant&apos;s performance at a glance.
          </p>
        </div>

        <button
          className="inline-flex items-center justify-center rounded-lg px-3 py-2.5 text-[11px] font-bold text-white sm:px-3.5 sm:text-xs"
          style={{ background: "var(--accent)" }}
          onClick={() => router.push("/orders")}
        >
          View orders
        </button>
      </div>

      {isError ? (
        <div
          className="mb-4 flex flex-col items-start gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <p className="m-0 text-xs" style={{ color: "var(--text-secondary)" }}>
            Unable to load dashboard statistics. Please try again.
          </p>

          <button
            className="rounded-lg px-3 py-2 text-xs font-bold text-white"
            style={{ background: "var(--accent)" }}
            onClick={() => refetch()}
          >
            Retry
          </button>
        </div>
      ) : null}

      <div className="mb-4 grid grid-cols-2 gap-2 sm:gap-4 xl:grid-cols-4">
        <StatCard
          label="Revenue (7 days)"
          value={isLoading ? "—" : formatCurrency(stats?.revenue ?? 0)}
          change={stats?.revenueChange ?? "0%"}
          positive={stats?.revenuePositive}
          icon={DollarSign}
        />

        <StatCard
          label="Orders (7 days)"
          value={isLoading ? "—" : String(stats?.orders ?? 0)}
          change={stats?.ordersChange ?? "0%"}
          positive={stats?.ordersPositive}
          icon={ShoppingBag}
        />

        <StatCard
          label="Reservations (7 days)"
          value={isLoading ? "—" : String(stats?.reservations ?? 0)}
          change={stats?.reservationsChange ?? "0%"}
          positive={stats?.reservationsPositive}
          icon={CalendarCheck}
        />

        <StatCard
          label="New customers (7 days)"
          value={isLoading ? "—" : String(stats?.customers ?? 0)}
          change={stats?.customersChange ?? "0%"}
          positive={stats?.customersPositive}
          icon={Users}
        />
      </div>

      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.8fr)_minmax(270px,1fr)]">
        <RevenueChart />
        <OrderMixChart />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,1fr)]">
        <RecentOrders />
        <TopItems />
      </div>
    </div>
  );
}
