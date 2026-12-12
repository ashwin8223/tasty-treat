import type { UpdatableOrderStatus } from "../types";
import { formatCurrency } from "../utils/orderUtils";
import { StatusBadge } from "./StatusBadge";
import type { Order } from "../types";

import { OrderStatusSelect } from "./OrderStatusSelect";

type OrderCardProps = {
  order: Order;
  canEdit: boolean;
  isPending: boolean;
  onStatusChange: (orderId: number, status: UpdatableOrderStatus) => void;
};

export function OrderCard({
  order,
  canEdit,
  isPending,
  onStatusChange,
}: OrderCardProps) {
  return (
    <article
      className="rounded-lg border p-3"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p
            className="mb-1 text-xs font-bold"
            style={{ color: "var(--accent)" }}
          >
            {order.id}
          </p>

          <p
            className="mb-0 truncate text-xs font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            {order.customer}
          </p>

          <p
            className="mb-0 mt-1 text-[10px]"
            style={{ color: "var(--text-muted)" }}
          >
            {order.date}
          </p>
        </div>

        <StatusBadge status={order.status} />
      </div>

      <div
        className="my-3 flex items-center justify-between border-t pt-3"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <div>
          <p className="mb-1 text-[9px]" style={{ color: "var(--text-muted)" }}>
            Payment method
          </p>

          <p
            className="mb-0 text-[11px]"
            style={{ color: "var(--text-secondary)" }}
          >
            {order.method}
          </p>
        </div>

        <div className="text-right">
          <p className="mb-1 text-[9px]" style={{ color: "var(--text-muted)" }}>
            Amount
          </p>

          <p
            className="mb-0 text-xs font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            {formatCurrency(order.amount)}
          </p>
        </div>
      </div>

      <div>
        <p
          className="mb-2 text-[9px] font-semibold uppercase tracking-wide"
          style={{ color: "var(--text-muted)" }}
        >
          Update status
        </p>

        <OrderStatusSelect
          order={order}
          canEdit={canEdit}
          isPending={isPending}
          onStatusChange={onStatusChange}
        />
      </div>
    </article>
  );
}
