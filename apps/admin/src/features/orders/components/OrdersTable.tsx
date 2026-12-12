import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

import type { UpdatableOrderStatus } from "../types";
import { formatCurrency } from "../utils/orderUtils";
import { StatusBadge } from "./StatusBadge";
import type { Order } from "../types";

import { OrderStatusSelect } from "./OrderStatusSelect";

type SortKey = "id" | "customer" | "method" | "amount" | "status";

type OrdersTableProps = {
  orders: Order[];
  canEdit: boolean;
  isPending: boolean;
  onStatusChange: (orderId: number, status: UpdatableOrderStatus) => void;
  sortKey?: SortKey;
  sortDirection?: "asc" | "desc";
  onSort: (key: SortKey) => void;
};

const headings: { label: string; key?: SortKey }[] = [
  { label: "Order", key: "id" },
  { label: "Customer", key: "customer" },
  { label: "Payment method", key: "method" },
  { label: "Amount", key: "amount" },
  { label: "Status", key: "status" },
  { label: "Update status" },
];

const cellClass = "border-b px-4 py-4 lg:px-5";

const cellBorderStyle = {
  borderColor: "var(--border-subtle)",
};

export function OrdersTable({
  orders,
  canEdit,
  isPending,
  onStatusChange,
  sortKey,
  sortDirection,
  onSort,
}: OrdersTableProps) {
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
                className={`${cellClass} font-bold`}
                style={{ ...cellBorderStyle, color: "var(--accent)" }}
              >
                {order.id}
              </td>

              <td className={cellClass} style={cellBorderStyle}>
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
                className={cellClass}
                style={{
                  ...cellBorderStyle,
                  color: "var(--text-secondary)",
                }}
              >
                {order.method}
              </td>

              <td
                className={`${cellClass} font-bold`}
                style={{
                  ...cellBorderStyle,
                  color: "var(--text-primary)",
                }}
              >
                {formatCurrency(order.amount)}
              </td>

              <td className={cellClass} style={cellBorderStyle}>
                <StatusBadge status={order.status} />
              </td>

              <td className={cellClass} style={cellBorderStyle}>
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
