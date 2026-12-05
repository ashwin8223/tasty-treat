import {
  ShoppingBag,
  Clock3,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import type { Order } from "../types";

interface OrdersSummaryProps {
  orders: Order[];
  isLoading: boolean;
}

interface SummaryCard {
  label: string;
  value: number;
  icon: LucideIcon;
  description: string;
}

export function OrdersSummary({ orders, isLoading }: OrdersSummaryProps) {
  const summaryCards: SummaryCard[] = [
    {
      label: "Total orders",
      value: orders.length,
      icon: ShoppingBag,
      description: "All recorded orders",
    },
    {
      label: "Pending orders",
      value: orders.filter((order) => order.status === "Pending").length,
      icon: Clock3,
      description: "Awaiting preparation",
    },
    {
      label: "Preparing",
      value: orders.filter((order) => order.status === "Preparing").length,
      icon: ShoppingBag,
      description: "Currently being prepared",
    },
    {
      label: "Completed",
      value: orders.filter((order) => order.status === "Completed").length,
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
