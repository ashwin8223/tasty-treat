import { StatusBadge } from "../StatusBadge";
import type { Order } from "../types";
import type { UpdatableOrderStatus } from "../apiOrders";
import { formatCurrency } from "../orderUtils";
import { OrderStatusSelect } from "./OrderStatusSelect";

interface OrdersTableProps {
  orders: Order[];
  canEdit: boolean;
  isPending: boolean;
  onStatusChange: (orderId: number, status: UpdatableOrderStatus) => void;
}

export function OrdersTable({
  orders,
  canEdit,
  isPending,
  onStatusChange,
}: OrdersTableProps) {
  return (
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full min-w-190 border-collapse text-left text-[11px]">
        <thead>
          <tr>
            {[
              "Order",
              "Customer",
              "Order type",
              "Amount",
              "Status",
              "Update status",
            ].map((heading) => (
              <th
                key={heading}
                className="border-b px-4 py-3 text-[9px] font-bold uppercase tracking-wider lg:px-5"
                style={{
                  color: "var(--text-muted)",
                  borderColor: "var(--border)",
                }}
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.databaseId}>
              <td
                className="border-b px-4 py-4 font-bold lg:px-5"
                style={{
                  color: "var(--accent)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                {order.id}
              </td>

              <td
                className="border-b px-4 py-4 lg:px-5"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <strong
                  className="block text-[11px]"
                  style={{ color: "var(--text-primary)" }}
                >
                  {order.customer}
                </strong>

                <span
                  className="mt-1 block text-[9px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {order.date}
                </span>
              </td>

              <td
                className="border-b px-4 py-4 lg:px-5"
                style={{
                  color: "var(--text-secondary)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                {order.method}
              </td>

              <td
                className="border-b px-4 py-4 font-bold lg:px-5"
                style={{
                  color: "var(--text-primary)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                {formatCurrency(order.amount)}
              </td>

              <td
                className="border-b px-4 py-4 lg:px-5"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <StatusBadge status={order.status} />
              </td>

              <td
                className="border-b px-4 py-4 lg:px-5"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <OrderStatusSelect
                  order={order}
                  canEdit={canEdit}
                  isPending={isPending}
                  onStatusChange={onStatusChange}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
