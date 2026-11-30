"use client";

import { CalendarCheck, IndianRupee, ShoppingBag, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { StatCard } from "../../components/ui/StatCard";
import { RevenueChart } from "../../components/dashboard/RevenueChart";
import { OrderMixChart } from "../../components/dashboard/OrderMixChart";
import { RecentOrders } from "../../components/dashboard/RecentOrders";
import { TopItems } from "../../components/dashboard/TopItems";

export function DashboardPage() {
  const router = useRouter();
  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <div
            className="mb-2 text-[10px] font-bold tracking-[.11em]"
            style={{ color: "var(--text-muted)" }}
          >
            FRIDAY, 27 NOVEMBER 2026
          </div>
          <h2
            className="m-0 text-xl font-extrabold tracking-tight sm:text-2xl"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            Good morning, Owner{" "}
            <span style={{ color: "var(--accent)" }}>✦</span>
          </h2>
          <p
            className="mb-0 mt-1.5 text-[11px] sm:text-[13px]"
            style={{ color: "var(--text-secondary)" }}
          >
            Here's your restaurant's performance at a glance.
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
      <div className="mb-4 grid grid-cols-2 gap-2 sm:gap-4 xl:grid-cols-4">
        <StatCard
          label="Total revenue"
          value="₹1,84,520"
          change="12.8%"
          icon={IndianRupee}
        />
        <StatCard
          label="Total orders"
          value="451"
          change="8.2%"
          icon={ShoppingBag}
        />
        <StatCard
          label="Reservations"
          value="86"
          change="4.6%"
          icon={CalendarCheck}
        />
        <StatCard
          label="Total customers"
          value="1,284"
          change="10.1%"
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
      <div
        className="mt-4 text-center text-[10px]"
        style={{ color: "var(--text-muted)" }}
      >
        Demo dashboard · All figures and records are sample data and are not
        connected to Supabase.
      </div>
    </div>
  );
}
