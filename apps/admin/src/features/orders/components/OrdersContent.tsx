import { XCircle } from "lucide-react";

import { OrderCard } from "./OrderCard";
import { OrdersFilters } from "./OrdersFilters";
import { OrdersPagination } from "./OrdersPagination";
import { OrdersSummary } from "./OrdersSummary";
import { OrdersTable } from "./OrdersTable";

import type { OrdersSortKey } from "../hooks/useOrdersPage";
import type { Order } from "../types";
import type { StatusFilter } from "../utils/orderUtils";

type OrdersContentProps = {
  orders: Order[];
  filteredOrders: Order[];
  sortedOrders: Order[];
  paginatedOrders: Order[];

  search: string;
  statusFilter: StatusFilter;

  page: number;
  pageSize: number;
  totalPages: number;

  sortKey: OrdersSortKey | undefined;
  sortDirection: "asc" | "desc" | undefined;

  canEdit: boolean;
  isPending: boolean;
  isFetching: boolean;

  onRefresh: () => void;
  onSearchChange: (value: string) => void;
  onStatusFilterChange: (value: StatusFilter) => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onSort: (key: OrdersSortKey) => void;
  onStatusChange: (
    orderId: number,
    status: import("../types").UpdatableOrderStatus,
  ) => void;
};

export function OrdersContent({
  orders,
  filteredOrders,
  sortedOrders,
  paginatedOrders,
  search,
  statusFilter,
  page,
  pageSize,
  totalPages,
  sortKey,
  sortDirection,
  canEdit,
  isPending,
  isFetching,
  onRefresh,
  onSearchChange,
  onStatusFilterChange,
  onPageChange,
  onPageSizeChange,
  onSort,
  onStatusChange,
}: OrdersContentProps) {
  return (
    <>
      <OrdersSummary orders={orders} />

      <section
        className="min-w-0 overflow-hidden rounded-xl border shadow-(--shadow)"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <OrdersFilters
          search={search}
          statusFilter={statusFilter}
          totalOrders={filteredOrders.length}
          isFetching={isFetching}
          onRefresh={onRefresh}
          onSearchChange={onSearchChange}
          onStatusFilterChange={onStatusFilterChange}
        />

        <div className="space-y-3 p-3 md:hidden">
          {paginatedOrders.map((order) => (
            <OrderCard
              key={order.databaseId}
              order={order}
              canEdit={canEdit}
              isPending={isPending}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>

        <OrdersTable
          orders={paginatedOrders}
          canEdit={canEdit}
          isPending={isPending}
          onStatusChange={onStatusChange}
          sortKey={sortKey}
          sortDirection={sortDirection}
          onSort={onSort}
        />

        {paginatedOrders.length === 0 && (
          <div className="px-5 py-12 text-center">
            <XCircle
              size={25}
              className="mx-auto"
              style={{ color: "var(--text-muted)" }}
            />

            <p className="mb-0 mt-3 text-xs font-semibold">No orders found</p>

            <p
              className="mb-0 mt-1 text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              {orders.length === 0
                ? "There are no orders yet."
                : "Try changing your search or status filter."}
            </p>
          </div>
        )}

        <OrdersPagination
          page={page}
          pageSize={pageSize}
          totalOrders={sortedOrders.length}
          totalPages={totalPages}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />

        <div
          className="border-t px-4 py-3 text-[10px] sm:px-5"
          style={{
            borderColor: "var(--border)",
            color: "var(--text-muted)",
          }}
        >
          Live data · Connected to Supabase.
        </div>
      </section>
    </>
  );
}
