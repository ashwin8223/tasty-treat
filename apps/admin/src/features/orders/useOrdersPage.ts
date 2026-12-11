import { useEffect, useMemo, useState } from "react";

import { getCurrentUserRole } from "@/data/apiAuth";

import type { UpdatableOrderStatus } from "./apiOrders";
import { matchesOrderStatus, type StatusFilter } from "./orderUtils";
import { useOrders } from "./useOrders";
import { useUpdateOrderStatus } from "./useUpdateOrderStatus";
import type { Order, OrderStatus } from "./types";

export type OrdersSortKey = "id" | "customer" | "method" | "amount" | "status";

type SortConfig = {
  key: OrdersSortKey;
  direction: "asc" | "desc";
};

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

export function useOrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sort, setSort] = useState<SortConfig | null>(null);
  const [isReadOnly, setIsReadOnly] = useState(true);
  const [roleVerified, setRoleVerified] = useState(false);

  const ordersQuery = useOrders();
  const updateOrderStatus = useUpdateOrderStatus();

  const orders = ordersQuery.data ?? EMPTY_ORDERS;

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

  function handleSort(key: OrdersSortKey) {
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

  return {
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

    isLoading: ordersQuery.isLoading,
    isError: ordersQuery.isError,
    error: ordersQuery.error,
    isFetching: ordersQuery.isFetching,

    refetch: ordersQuery.refetch,

    isReadOnly,
    roleVerified,
    canEdit: roleVerified && !isReadOnly,

    isUpdatingOrder: updateOrderStatus.isPending,

    handleSearchChange,
    handleStatusFilterChange,
    handlePageChange: setPage,
    handlePageSizeChange,
    handleSort,
    handleStatusChange,
  };
}
