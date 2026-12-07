import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { StatusBadge } from "../StatusBadge";
import type { Order } from "../types";
import type { UpdatableOrderStatus } from "../apiOrders";
import { formatCurrency } from "../orderUtils";
import { OrderStatusSelect } from "./OrderStatusSelect";

type SortKey = "id" | "customer" | "method" | "amount" | "status";

interface OrdersTableProps {
  orders: Order[];
  canEdit: boolean;
  isPending: boolean;
  onStatusChange: (orderId: number, status: UpdatableOrderStatus) => void;
  sortKey?: SortKey;
  sortDirection?: "asc" | "desc";
  onSort: (key: SortKey) => void;
}

export function OrdersTable({
  orders,
  canEdit,
  isPending,
  onStatusChange,
  sortKey,
  sortDirection,
  onSort,
}: OrdersTableProps) {
  const headings: { label: string; key?: SortKey }[] = [
    { label: "Order", key: "id" },
    { label: "Customer", key: "customer" },
    { label: "Order type", key: "method" },
    { label: "Amount", key: "amount" },
    { label: "Status", key: "status" },
    { label: "Update status" },
  ];

  return (
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full min-w-190 border-collapse text-left text-[11px]">
        <thead>
          <tr>
            {headings.map(({ label, key }) => (
              <th
                key={label}
                aria-sort={
                  key && sortKey === key
                    ? sortDirection === "asc"
                      ? "ascending"
                      : "descending"
                    : "none"
                }
                className="border-b px-4 py-3 text-[9px] font-bold uppercase tracking-wider lg:px-5"
                style={{
                  color: "var(--text-muted)",
                  borderColor: "var(--border)",
                }}
              >
                {key ? (
                  <button
                    type="button"
                    onClick={() => onSort(key)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-(--text-primary)"
                    aria-label={`Sort by ${label}`}
                  >
                    {label}
                    {sortKey === key ? (
                      sortDirection === "asc" ? (
                        <ArrowUp size={12} />
                      ) : (
                        <ArrowDown size={12} />
                      )
                    ) : (
                      <ArrowUpDown size={12} />
                    )}
                  </button>
                ) : (
                  label
                )}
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
