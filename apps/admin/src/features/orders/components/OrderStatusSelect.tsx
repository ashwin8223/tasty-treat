import { Select, type SelectOption } from "@/components/ui/Select";

import type { Order, OrderStatus, UpdatableOrderStatus } from "../types";
import { editableStatusOptions } from "../utils/orderUtils";

type OrderStatusSelectProps = {
  order: Order;
  canEdit: boolean;
  isPending: boolean;
  onStatusChange: (orderId: number, status: UpdatableOrderStatus) => void;
};

export function OrderStatusSelect({
  order,
  canEdit,
  isPending,
  onStatusChange,
}: OrderStatusSelectProps) {
  const options: SelectOption<OrderStatus>[] = editableStatusOptions.map(
    (status) => ({
      value: status,
      label: status,
    }),
  );

  if (order.status === "Unknown") {
    options.unshift({
      value: "Unknown",
      label: "Unknown",
    });
  }

  const isCompleted = order.status === "Completed";

  return (
    <Select
      value={order.status}
      options={options}
      disabled={
        !canEdit || isCompleted || order.status === "Unknown" || isPending
      }
      onChange={(status) => {
        if (status !== "Unknown" && !isCompleted) {
          onStatusChange(order.databaseId, status);
        }
      }}
      ariaLabel={`Update status for ${order.id}`}
      className="h-9 w-full min-w-32 text-[10px]"
    />
  );
}
