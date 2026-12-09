import {
  ShoppingBag,
  Clock3,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";

import type { Order } from "../types";

type OrdersSummaryProps = {
  orders: Order[];
  isLoading: boolean;
};

type SummaryCard = {
  label: string;
  value: number;
  icon: LucideIcon;
  description: string;
};

export function OrdersSummary({ orders, isLoading }: OrdersSummaryProps) {
  const orderCounts = orders.reduce(
    (counts, order) => {
      counts[order.status] = (counts[order.status] ?? 0) + 1;
      return counts;
    },
    {} as Record<string, number>,
  );

  const summaryCards: SummaryCard[] = [
    {
      label: "Total orders",
      value: orders.length,
      icon: ShoppingBag,
      description: "All recorded orders",
    },
    {
      label: "Pending orders",
      value: orderCounts.Pending ?? 0,
      icon: Clock3,
      description: "Awaiting preparation",
    },
    {
      label: "Preparing",
      value: orderCounts.Preparing ?? 0,
      icon: ShoppingBag,
      description: "Currently being prepared",
    },
    {
      label: "Completed",
      value: orderCounts.Completed ?? 0,
      icon: CheckCircle2,
      description: "Successfully delivered",
    },
  ];

  return (
    <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
      {summaryCards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.label}
            className="rounded-xl border p-3 shadow-(--shadow) sm:p-4"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-[10px] font-semibold sm:text-[11px]"
                style={{ color: "var(--text-secondary)" }}
              >
                {card.label}
              </span>

              <Icon size={17} style={{ color: "var(--accent)" }} />
            </div>

            <div className="mt-3 text-xl font-extrabold sm:text-2xl">
              {isLoading ? "—" : card.value}
            </div>

            <p
              className="mb-0 mt-1 text-[9px] sm:text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              {card.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
