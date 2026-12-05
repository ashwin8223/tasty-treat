"use client";

import { useEffect, useMemo, useState } from "react";
import { XCircle, Lock } from "lucide-react";
import { getCurrentUserRole } from "../../data/apiAuth";
import { useOrders } from "./useOrders";
import { useUpdateOrderStatus } from "./useUpdateOrderStatus";
import type { UpdatableOrderStatus } from "./apiOrders";
import { matchesOrderStatus, type StatusFilter } from "./orderUtils";
import { OrdersFilters } from "./components/OrdersFilters";
import { OrdersPagination } from "./components/OrdersPagination";
import { OrdersTable } from "./components/OrdersTable";
import { OrderCard } from "./components/OrderCard";
import { OrdersSummary } from "./components/OrdersSummary";

export function OrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isReadOnly, setIsReadOnly] = useState(true);
  const [roleVerified, setRoleVerified] = useState(false);

  const { data: orders = [], isLoading, isError, error } = useOrders();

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
          setIsReadOnly(true);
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

    return orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(searchValue) ||
        order.customer.toLowerCase().includes(searchValue);

      return matchesSearch && matchesOrderStatus(order.status, statusFilter);
    });
  }, [orders, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / pageSize));

  // Keep the displayed page within the available page range.
  const currentPage = Math.min(page, totalPages);

  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;

    return filteredOrders.slice(startIndex, startIndex + pageSize);
  }, [filteredOrders, currentPage, pageSize]);

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleStatusFilterChange(value: StatusFilter) {
    setStatusFilter(value);
    setPage(1);
  }

  function handlePageSizeChange(size: number) {
    setPageSize(size);
    setPage(1);
  }

  function handleStatusChange(orderId: number, status: UpdatableOrderStatus) {
    if (!roleVerified || isReadOnly) return;

    updateOrderStatus.mutate({
      orderId,
      status,
    });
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
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <OrdersFilters
          search={search}
          statusFilter={statusFilter}
          totalOrders={filteredOrders.length}
          onSearchChange={handleSearchChange}
          onStatusFilterChange={handleStatusFilterChange}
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
              totalOrders={filteredOrders.length}
              totalPages={totalPages}
              onPageChange={setPage}
              onPageSizeChange={handlePageSizeChange}
            />
          </>
        )}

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
    </div>
  );
}
