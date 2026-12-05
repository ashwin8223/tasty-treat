"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Clock3,
  DollarSign,
  ShoppingBag,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCurrency } from "../../data/mockData";

type Period = "7d" | "30d" | "90d" | "12m";

const revenueSeries: Record<
  Period,
  { label: string; revenue: number; orders: number }[]
> = {
  "7d": [
    { label: "Mon", revenue: 820, orders: 42 },
    { label: "Tue", revenue: 960, orders: 51 },
    { label: "Wed", revenue: 890, orders: 47 },
    { label: "Thu", revenue: 1180, orders: 62 },
    { label: "Fri", revenue: 1420, orders: 75 },
    { label: "Sat", revenue: 1760, orders: 91 },
    { label: "Sun", revenue: 1580, orders: 83 },
  ],
  "30d": [
    { label: "Week 1", revenue: 5840, orders: 312 },
    { label: "Week 2", revenue: 6320, orders: 348 },
    { label: "Week 3", revenue: 7180, orders: 382 },
    { label: "Week 4", revenue: 6940, orders: 371 },
  ],
  "90d": [
    { label: "Oct 1", revenue: 18400, orders: 980 },
    { label: "Oct 15", revenue: 19600, orders: 1040 },
    { label: "Nov 1", revenue: 21300, orders: 1120 },
    { label: "Nov 15", revenue: 22600, orders: 1190 },
    { label: "Dec 1", revenue: 24800, orders: 1310 },
    { label: "Dec 15", revenue: 23900, orders: 1260 },
  ],
  "12m": [
    { label: "Jan", revenue: 14200, orders: 760 },
    { label: "Feb", revenue: 15100, orders: 805 },
    { label: "Mar", revenue: 16300, orders: 864 },
    { label: "Apr", revenue: 15800, orders: 842 },
    { label: "May", revenue: 17400, orders: 925 },
    { label: "Jun", revenue: 18900, orders: 1004 },
    { label: "Jul", revenue: 19300, orders: 1020 },
    { label: "Aug", revenue: 20700, orders: 1092 },
    { label: "Sep", revenue: 21800, orders: 1150 },
    { label: "Oct", revenue: 23100, orders: 1218 },
    { label: "Nov", revenue: 24600, orders: 1302 },
    { label: "Dec", revenue: 25900, orders: 1360 },
  ],
};

const channelData = [
  { name: "Delivery", value: 42, color: "#6687df" },
  { name: "Dine in", value: 36, color: "#e8794a" },
  { name: "Pickup", value: 22, color: "#35a783" },
];

const statusData = [
  { status: "Completed", count: 684, color: "#269b73" },
  { status: "Preparing", count: 186, color: "#6687df" },
  { status: "Pending", count: 94, color: "#d39a3d" },
  { status: "Cancelled", count: 36, color: "#d66c6c" },
];

const categoryData = [
  { category: "Burgers", revenue: 8240 },
  { category: "Pizza", revenue: 6920 },
  { category: "Beverages", revenue: 5140 },
  { category: "Sides", revenue: 3860 },
  { category: "Desserts", revenue: 2740 },
];

const productData = [
  { name: "Classic Smash Burger", sold: 248, revenue: 3224 },
  { name: "Margherita Pizza", sold: 196, revenue: 2940 },
  { name: "Truffle Parmesan Fries", sold: 174, revenue: 1566 },
  { name: "Iced Caramel Latte", sold: 152, revenue: 1216 },
  { name: "Chocolate Brownie", sold: 128, revenue: 1024 },
];

const reservationData = [
  { day: "Mon", reservations: 18 },
  { day: "Tue", reservations: 22 },
  { day: "Wed", reservations: 19 },
  { day: "Thu", reservations: 28 },
  { day: "Fri", reservations: 36 },
  { day: "Sat", reservations: 48 },
  { day: "Sun", reservations: 41 },
];

const hourlyData = [
  { hour: "9 AM", orders: 12 },
  { hour: "10 AM", orders: 18 },
  { hour: "11 AM", orders: 32 },
  { hour: "12 PM", orders: 68 },
  { hour: "1 PM", orders: 82 },
  { hour: "2 PM", orders: 57 },
  { hour: "3 PM", orders: 28 },
  { hour: "4 PM", orders: 24 },
  { hour: "5 PM", orders: 38 },
  { hour: "6 PM", orders: 61 },
  { hour: "7 PM", orders: 88 },
  { hour: "8 PM", orders: 96 },
  { hour: "9 PM", orders: 73 },
  { hour: "10 PM", orders: 34 },
];

const tooltipStyle = {
  background: "var(--surface-elevated)",
  border: "1px solid var(--border)",
  borderRadius: 10,
  color: "var(--text-primary)",
  fontSize: 12,
  boxShadow: "var(--shadow)",
};

const axisTick = {
  fill: "var(--text-muted)",
  fontSize: 11,
};

function Panel({
  title,
  description,
  action,
  children,
  className = "",
}: {
  title: string;
  description: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`min-w-0 rounded-xl border p-4 shadow-(--shadow) sm:p-5 ${className}`}
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2
            className="m-0 text-sm font-bold"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            {title}
          </h2>

          <p
            className="mb-0 mt-1 text-[11px]"
            style={{ color: "var(--text-muted)" }}
          >
            {description}
          </p>
        </div>

        {action}
      </div>

      {children}
    </section>
  );
}

function MetricCard({
  label,
  value,
  change,
  positive,
  icon: Icon,
  note,
}: {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: LucideIcon;
  note: string;
}) {
  return (
    <article
      className="min-w-0 rounded-xl border p-4 shadow-(--shadow) sm:p-4.5"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className="text-xs font-semibold"
          style={{ color: "var(--text-secondary)" }}
        >
          {label}
        </span>

        <span
          className="grid h-8.5 w-8.5 flex-none place-items-center rounded-[9px]"
          style={{
            background: "var(--accent-soft)",
            color: "var(--accent)",
          }}
        >
          <Icon size={19} />
        </span>
      </div>

      <div
        className="my-3 wrap-break-word text-[23px] font-extrabold tracking-tight"
        style={{ fontFamily: "Manrope, sans-serif" }}
      >
        {value}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span
          className="inline-flex items-center gap-0.5 text-[11px] font-bold"
          style={{ color: positive ? "var(--green)" : "var(--red)" }}
        >
          {positive ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
          {change}
        </span>

        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
          {note}
        </span>
      </div>
    </article>
  );
}

export function AnalyticsPage() {
  const [period, setPeriod] = useState<Period>("30d");

  const trend = useMemo(() => revenueSeries[period], [period]);

  const totalRevenue = trend.reduce((sum, point) => sum + point.revenue, 0);

  const totalOrders = trend.reduce((sum, point) => sum + point.orders, 0);

  const averageOrderValue = totalOrders ? totalRevenue / totalOrders : 0;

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
            onChange={(event) => setPeriod(event.target.value as Period)}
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

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-2 sm:gap-4 xl:grid-cols-4">
        <MetricCard
          label="Gross revenue"
          value={formatCurrency(totalRevenue)}
          change="12.8%"
          positive
          icon={DollarSign}
          note="Compared with previous period"
        />

        <MetricCard
          label="Total orders"
          value={totalOrders.toLocaleString("en-US")}
          change="8.4%"
          positive
          icon={ShoppingBag}
          note="Compared with previous period"
        />

        <MetricCard
          label="Average order value"
          value={formatCurrency(averageOrderValue)}
          change="2.1%"
          positive
          icon={BarChart3}
          note="Revenue divided by orders"
        />

        <MetricCard
          label="Returning customers"
          value="38.6%"
          change="1.4%"
          positive={false}
          icon={Users}
          note="Share of repeat customers"
        />
      </div>

      {/* Revenue and order channels */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.9fr)]">
        <Panel
          title="Revenue performance"
          description="Revenue generated during the selected period"
          action={
            <span
              className="rounded-md px-2 py-1 text-[10px] font-semibold"
              style={{
                background: "var(--accent-soft)",
                color: "var(--accent)",
              }}
            >
              Sample data
            </span>
          }
        >
          <div
            className="mb-2 flex flex-wrap items-center gap-4 text-[10px]"
            style={{ color: "var(--text-secondary)" }}
          >
            <span className="inline-flex items-center gap-2">
              <i
                className="h-2 w-2 rounded-full"
                style={{ background: "var(--accent)" }}
              />
              Revenue
            </span>

            <span className="inline-flex items-center gap-2">
              <i
                className="h-2 w-2 rounded-full"
                style={{ background: "#6687df" }}
              />
              Orders
            </span>
          </div>

          <div className="h-52.5 w-full sm:h-58.75">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={trend}
                margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="var(--border-subtle)"
                  strokeDasharray="4 5"
                  vertical={false}
                />

                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={axisTick}
                  dy={10}
                />

                <YAxis
                  yAxisId="revenue"
                  axisLine={false}
                  tickLine={false}
                  tick={axisTick}
                  tickFormatter={(value) => formatCurrency(Number(value))}
                />

                <YAxis yAxisId="orders" orientation="right" hide />

                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value, name) => [
                    name === "revenue"
                      ? formatCurrency(Number(value))
                      : Number(value),
                    name === "revenue" ? "Revenue" : "Orders",
                  ]}
                />

                <Area
                  yAxisId="revenue"
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--accent)"
                  strokeWidth={2.5}
                  fill="var(--accent)"
                  fillOpacity={0.12}
                  activeDot={{ r: 5, strokeWidth: 0 }}
                />

                <Line
                  yAxisId="orders"
                  type="monotone"
                  dataKey="orders"
                  stroke="#6687df"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel
          title="Order channels"
          description="How customers place their orders"
        >
          <div className="relative mx-auto h-55 max-w-70">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={channelData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={66}
                  outerRadius={91}
                  paddingAngle={3}
                  stroke="none"
                >
                  {channelData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => [`${value}%`, "Share"]}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <strong
                className="text-2xl font-extrabold"
                style={{ fontFamily: "Manrope, sans-serif" }}
              >
                100%
              </strong>

              <span
                className="text-[10px]"
                style={{ color: "var(--text-muted)" }}
              >
                Order mix
              </span>
            </div>
          </div>

          <div className="space-y-3">
            {channelData.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between text-xs"
              >
                <span
                  className="flex items-center gap-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <i
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: item.color }}
                  />
                  {item.name}
                </span>

                <strong>{item.value}%</strong>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Order status and category revenue */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Panel
          title="Orders by status"
          description="Current distribution across order statuses"
        >
          <div className="h-65 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={statusData}
                layout="vertical"
                margin={{ top: 4, right: 12, left: 8, bottom: 4 }}
              >
                <CartesianGrid
                  stroke="var(--border-subtle)"
                  horizontal={false}
                />

                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={axisTick}
                />

                <YAxis
                  type="category"
                  dataKey="status"
                  width={78}
                  axisLine={false}
                  tickLine={false}
                  tick={axisTick}
                />

                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => [
                    Number(value).toLocaleString("en-US"),
                    "Orders",
                  ]}
                />

                <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={22}>
                  {statusData.map((entry) => (
                    <Cell key={entry.status} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel
          title="Revenue by category"
          description="Sales contribution across menu categories"
        >
          <div className="h-65 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryData}
                margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="var(--border-subtle)"
                  strokeDasharray="4 5"
                  vertical={false}
                />

                <XAxis
                  dataKey="category"
                  axisLine={false}
                  tickLine={false}
                  tick={axisTick}
                  dy={8}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={axisTick}
                  tickFormatter={(value) => formatCurrency(Number(value))}
                />

                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => [
                    formatCurrency(Number(value)),
                    "Revenue",
                  ]}
                />

                <Bar
                  dataKey="revenue"
                  fill="var(--accent)"
                  radius={[6, 6, 0, 0]}
                  barSize={34}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      {/* Top products and reservations */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <Panel
          title="Top-selling menu items"
          description="Best-performing products by units sold"
          action={
            <span
              className="text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              Top 5 items
            </span>
          }
        >
          <div className="h-65 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={productData}
                layout="vertical"
                margin={{ top: 2, right: 14, left: 10, bottom: 2 }}
              >
                <CartesianGrid
                  stroke="var(--border-subtle)"
                  horizontal={false}
                />

                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={axisTick}
                />

                <YAxis
                  type="category"
                  dataKey="name"
                  width={142}
                  axisLine={false}
                  tickLine={false}
                  tick={axisTick}
                />

                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => [
                    Number(value).toLocaleString("en-US"),
                    "Units sold",
                  ]}
                />

                <Bar
                  dataKey="sold"
                  fill="#6687df"
                  radius={[0, 6, 6, 0]}
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel
          title="Reservation activity"
          description="Reservations received throughout the week"
        >
          <div
            className="mb-3 flex items-center gap-2 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            <CalendarDays size={14} />

            <strong
              className="text-base"
              style={{ color: "var(--text-primary)" }}
            >
              212
            </strong>

            <span>reservations this week</span>
          </div>

          <div className="h-55 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={reservationData}
                margin={{ top: 8, right: 6, left: -16, bottom: 0 }}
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
                  tick={axisTick}
                  dy={8}
                />

                <YAxis axisLine={false} tickLine={false} tick={axisTick} />

                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => [Number(value), "Reservations"]}
                />

                <Area
                  type="monotone"
                  dataKey="reservations"
                  stroke="#35a783"
                  strokeWidth={2.5}
                  fill="#35a783"
                  fillOpacity={0.12}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      {/* Peak ordering hours */}
      <Panel
        title="Peak ordering hours"
        description="Order volume by hour of day · Identify your busiest service windows"
      >
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {hourlyData.map((item) => {
            const intensity = item.orders / 96;

            return (
              <div
                key={item.hour}
                className="rounded-lg border px-2 py-3 text-center"
                style={{
                  background: `color-mix(in srgb, var(--accent) ${Math.round(intensity * 24)}%, var(--surface))`,
                  borderColor: "var(--border-subtle)",
                }}
              >
                <strong className="block text-sm">{item.orders}</strong>

                <span
                  className="mt-1 block text-[10px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {item.hour}
                </span>
              </div>
            );
          })}
        </div>

        <div
          className="mt-3 flex items-center justify-between text-[10px]"
          style={{ color: "var(--text-muted)" }}
        >
          <span className="inline-flex items-center gap-1.5">
            <Clock3 size={12} />
            Orders per hour
          </span>

          <span>Peak: 8 PM</span>
        </div>
      </Panel>

      {/* Sample data disclaimer */}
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
          Analytics currently displays illustrative sample data for layout and
          interaction testing. These figures are not connected to Supabase and
          must not be interpreted as actual restaurant performance.
        </p>
      </div>
    </div>
  );
}
