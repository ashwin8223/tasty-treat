import { Select } from "@/components/ui/Select";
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
  const options = [
    ...(order.status === "Unknown"
      ? [{ value: "Unknown", label: "Unknown" }]
      : []),
    ...editableStatusOptions.map((status) => ({
      value: status,
      label: status,
    })),
  ];

  return (
    <Select
      value={order.status}
      options={options}
      disabled={!canEdit || order.status === "Unknown" || isPending}
      onChange={(status) => {
        if (editableStatusOptions.includes(status as UpdatableOrderStatus)) {
          onStatusChange(order.databaseId, status as UpdatableOrderStatus);
        }
      }}
      ariaLabel={`Update status for ${order.id}`}
      className="h-9 w-full min-w-32 text-[10px]"
    />
  );
}
