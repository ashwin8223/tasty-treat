import type { Order } from "../types";
import type { UpdatableOrderStatus } from "../apiOrders";
import { editableStatusOptions } from "../orderUtils";

interface OrderStatusSelectProps {
  order: Order;
  canEdit: boolean;
  isPending: boolean;
  onStatusChange: (orderId: number, status: UpdatableOrderStatus) => void;
}

export function OrderStatusSelect({
  order,
  canEdit,
  isPending,
  onStatusChange,
}: OrderStatusSelectProps) {
  return (
    <select
      className="h-9 w-full min-w-32 rounded-lg border px-2 text-[10px] outline-none disabled:cursor-not-allowed disabled:opacity-60"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
        color: "var(--text-primary)",
      }}
      value={order.status}
      disabled={!canEdit || order.status === "Unknown" || isPending}
      onChange={(event) => {
        const status = event.target.value;

        if (editableStatusOptions.includes(status as UpdatableOrderStatus)) {
          onStatusChange(order.databaseId, status as UpdatableOrderStatus);
        }
      }}
      aria-label={`Update status for ${order.id}`}
    >
      {order.status === "Unknown" && <option value="Unknown">Unknown</option>}

      {editableStatusOptions.map((status) => (
        <option key={status} value={status}>
          {status}
        </option>
      ))}
    </select>
  );
}
