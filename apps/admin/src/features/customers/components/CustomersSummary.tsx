import { Users, UserPlus, ShoppingBag } from "lucide-react";
import type { Customer } from "../types";

type CustomersSummaryProps = {
  customers: Customer[];
  isLoading: boolean;
};

type SummaryCardProps = {
  label: string;
  value: string;
  icon: typeof Users;
};

function SummaryCard({ label, value, icon: Icon }: SummaryCardProps) {
  return (
    <div
      className="rounded-xl border p-4 shadow-(--shadow)"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="flex items-center justify-between">
        <span
          className="text-[11px] font-semibold"
          style={{ color: "var(--text-secondary)" }}
        >
          {label}
        </span>
        <Icon size={18} style={{ color: "var(--accent)" }} />
      </div>
      <p className="mb-0 mt-3 text-2xl font-extrabold">{value}</p>
    </div>
  );
}

export function CustomersSummary({
  customers,
  isLoading,
}: CustomersSummaryProps) {
  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);

  const newCustomers = customers.filter(
    (customer) => new Date(customer.createdAt) >= monthStart,
  ).length;

  const totalOrders = customers.reduce(
    (total, customer) => total + customer.orderCount,
    0,
  );

  const averageOrders = customers.length
    ? (totalOrders / customers.length).toFixed(1)
    : "0.0";

  return (
    <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
      <SummaryCard
        label="Total customers"
        value={isLoading ? "—" : customers.length.toLocaleString()}
        icon={Users}
      />
      <SummaryCard
        label="New this month"
        value={isLoading ? "—" : newCustomers.toLocaleString()}
        icon={UserPlus}
      />
      <SummaryCard
        label="Average orders per customer"
        value={isLoading ? "—" : averageOrders}
        icon={ShoppingBag}
      />
    </div>
  );
}
