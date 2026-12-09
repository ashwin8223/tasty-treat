"use client";

import { useEffect, useMemo, useState } from "react";
import { Lock, XCircle } from "lucide-react";

import { getCurrentUserRole } from "@/data/apiAuth";

import type { UpdatableOrderStatus } from "./apiOrders";
import { OrderCard } from "./components/OrderCard";
import { OrdersFilters } from "./components/OrdersFilters";
import { OrdersPagination } from "./components/OrdersPagination";
import { OrdersSummary } from "./components/OrdersSummary";
import { OrdersTable } from "./components/OrdersTable";
import { matchesOrderStatus, type StatusFilter } from "./orderUtils";
import { useOrders } from "./useOrders";
import { useUpdateOrderStatus } from "./useUpdateOrderStatus";
import type { Order, OrderStatus } from "./types";

type SortKey = "id" | "customer" | "method" | "amount" | "status";
type SortConfig = { key: SortKey; direction: "asc" | "desc" };

const EMPTY_ORDERS: Order[] = [];

const statusPriority: Record<OrderStatus, number> = {
  Pending: 1,
  Confirmed: 2,
  Preparing: 3,
  "On the way": 4,
  Completed: 5,
  Cancelled: 6,
  Unknown: 7,
};

export function OrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sort, setSort] = useState<SortConfig | null>(null);
  const [isReadOnly, setIsReadOnly] = useState(true);
  const [roleVerified, setRoleVerified] = useState(false);

  const { data, isLoading, isError, error } = useOrders();
  const orders = data ?? EMPTY_ORDERS;

  const updateOrderStatus = useUpdateOrderStatus();

  useEffect(() => {
    let isMounted = true;

    async function verifyRole() {
      try {
        const role = await getCurrentUserRole();

        if (isMounted) {
          setIsReadOnly(role !== "admin");
          setRoleVerified(true);
        }
      } catch {
        if (isMounted) {
          setRoleVerified(true);
        }
      }
    }

    verifyRole();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredOrders = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return orders.filter(
      (order) =>
        (order.id.toLowerCase().includes(searchValue) ||
          order.customer.toLowerCase().includes(searchValue)) &&
        matchesOrderStatus(order.status, statusFilter),
    );
  }, [orders, search, statusFilter]);

  const sortedOrders = useMemo(() => {
    if (!sort) return filteredOrders;

    return [...filteredOrders].sort((a, b) => {
      let result = 0;

      switch (sort.key) {
        case "id":
        case "customer":
        case "method":
          result = String(a[sort.key]).localeCompare(
            String(b[sort.key]),
            undefined,
            { numeric: true, sensitivity: "base" },
          );
          break;

        case "amount":
          result = a.amount - b.amount;
          break;

        case "status":
          result = statusPriority[a.status] - statusPriority[b.status];
          break;
      }

      return sort.direction === "asc" ? result : -result;
    });
  }, [filteredOrders, sort]);

  const totalPages = Math.max(1, Math.ceil(sortedOrders.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginatedOrders = useMemo(
    () =>
      sortedOrders.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [sortedOrders, currentPage, pageSize],
  );

  function handleSort(key: SortKey) {
    setSort((current) => ({
      key,
      direction:
        current?.key === key && current.direction === "asc" ? "desc" : "asc",
    }));

    setPage(1);
  }

  function handleStatusChange(orderId: number, status: UpdatableOrderStatus) {
    if (!roleVerified || isReadOnly) return;

    updateOrderStatus.mutate({ orderId, status });
  }

  const canEdit = roleVerified && !isReadOnly;

  return (
    <div className="min-w-0">
      <div className="mb-6">
        <h2
          className="m-0 text-xl font-extrabold tracking-tight sm:text-2xl"
          style={{ fontFamily: "Manrope, sans-serif" }}
        >
          Order management
        </h2>

        <p
          className="mb-0 mt-1.5 text-[11px] sm:text-[13px]"
          style={{ color: "var(--text-secondary)" }}
        >
          Review orders and monitor their fulfilment progress.
        </p>
      </div>

      {roleVerified && isReadOnly && (
        <div
          className="mb-5 flex items-center gap-2 rounded-lg border px-4 py-3 text-xs"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
        >
          <Lock size={15} />
          <span>Read-only access. Order status updates are disabled.</span>
        </div>
      )}

      <OrdersSummary orders={orders} isLoading={isLoading} />

      <section
        className="min-w-0 overflow-hidden rounded-xl border shadow-(--shadow)"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <OrdersFilters
          search={search}
          statusFilter={statusFilter}
          totalOrders={filteredOrders.length}
          onSearchChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          onStatusFilterChange={(value) => {
            setStatusFilter(value);
            setPage(1);
          }}
        />

        {isLoading ? (
          <div
            className="px-5 py-12 text-center text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            Loading orders...
          </div>
        ) : isError ? (
          <div className="px-5 py-12 text-center">
            <XCircle
              size={25}
              className="mx-auto"
              style={{ color: "var(--danger, #dc2626)" }}
            />

            <p className="mb-0 mt-3 text-xs font-semibold">
              Unable to load orders
            </p>

            <p
              className="mb-0 mt-1 text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              {error instanceof Error
                ? error.message
                : "Something went wrong while fetching orders."}
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-3 p-3 md:hidden">
              {paginatedOrders.map((order) => (
                <OrderCard
                  key={order.databaseId}
                  order={order}
                  canEdit={canEdit}
                  isPending={updateOrderStatus.isPending}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>

            <OrdersTable
              orders={paginatedOrders}
              canEdit={canEdit}
              isPending={updateOrderStatus.isPending}
              onStatusChange={handleStatusChange}
              sortKey={sort?.key}
              sortDirection={sort?.direction}
              onSort={handleSort}
            />

            {paginatedOrders.length === 0 && (
              <div className="px-5 py-12 text-center">
                <XCircle
                  size={25}
                  className="mx-auto"
                  style={{ color: "var(--text-muted)" }}
                />

                <p className="mb-0 mt-3 text-xs font-semibold">
                  No orders found
                </p>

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
              page={currentPage}
              pageSize={pageSize}
              totalOrders={sortedOrders.length}
              totalPages={totalPages}
              onPageChange={setPage}
              onPageSizeChange={(size) => {
                setPageSize(size);
                setPage(1);
              }}
            />
          </>
        )}

        <div
          className="border-t px-4 py-3 text-[10px] sm:px-5"
          style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
        >
          Live data · Connected to Supabase.
        </div>
      </section>
    </div>
  );
}
