"use client";

import { Lock, XCircle } from "lucide-react";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

import { OrdersContent } from "./components/OrdersContent";
import { useOrdersPage } from "./hooks/useOrdersPage";

export function OrdersPage() {
  const {
    search,
    statusFilter,
    pageSize,
    sort,

    orders,
    filteredOrders,
    sortedOrders,
    paginatedOrders,

    currentPage,
    totalPages,

    isLoading,
    isError,
    error,
    refetch,
    isFetching,

    isReadOnly,
    roleVerified,
    canEdit,
    isUpdatingOrder,

    handleSearchChange,
    handleStatusFilterChange,
    handlePageChange,
    handlePageSizeChange,
    handleSort,
    handleStatusChange,
  } = useOrdersPage();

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

      {isLoading ? (
        <div
          className="flex min-h-80 items-center justify-center rounded-xl border"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <LoadingSpinner size="lg" label="Loading orders..." />
        </div>
      ) : isError ? (
        <div
          role="alert"
          className="flex flex-col items-center justify-center rounded-xl border px-5 py-12 text-center"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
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

          <button
            type="button"
            className="mt-4 rounded-lg px-4 py-2 text-xs font-bold text-white"
            style={{ background: "var(--accent)" }}
            onClick={() => void refetch()}
          >
            Try again
          </button>
        </div>
      ) : (
        <OrdersContent
          orders={orders}
          filteredOrders={filteredOrders}
          sortedOrders={sortedOrders}
          paginatedOrders={paginatedOrders}
          search={search}
          statusFilter={statusFilter}
          page={currentPage}
          pageSize={pageSize}
          totalPages={totalPages}
          sortKey={sort?.key}
          sortDirection={sort?.direction}
          canEdit={canEdit}
          isPending={isUpdatingOrder}
          isFetching={isFetching}
          onRefresh={() => void refetch()}
          onSearchChange={handleSearchChange}
          onStatusFilterChange={handleStatusFilterChange}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          onSort={handleSort}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
}
