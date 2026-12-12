"use client";

import { useCallback, useMemo, useState } from "react";

import type { Customer } from "../types";

const DEFAULT_PAGE_SIZE = 10;
const PAGE_SIZE_OPTIONS = [10, 25, 50] as const;

const CUSTOMER_SORT_KEYS = [
  "fullName",
  "id",
  "orderCount",
  "totalSpent",
  "reservationCount",
  "createdAt",
] as const;

type CustomerSortKey = (typeof CUSTOMER_SORT_KEYS)[number];

type SortConfig = {
  key: CustomerSortKey;
  direction: "asc" | "desc";
};

function isCustomerSortKey(key: string): key is CustomerSortKey {
  return CUSTOMER_SORT_KEYS.some((sortKey) => sortKey === key);
}

function formatCustomerId(id: number): string {
  return `CUS-${String(id).padStart(4, "0")}`;
}

type UseCustomersTableOptions = {
  customers: Customer[];
};

export function useCustomersTable({ customers }: UseCustomersTableOptions) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(DEFAULT_PAGE_SIZE);
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);

  const filteredCustomers = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    if (!searchTerm) return customers;

    return customers.filter((customer) =>
      [
        customer.fullName,
        customer.email ?? "",
        customer.phone ?? "",
        customer.city ?? "",
        formatCustomerId(customer.id),
        String(customer.id),
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm),
    );
  }, [customers, search]);

  const sortedCustomers = useMemo(() => {
    if (!sortConfig) return filteredCustomers;

    return [...filteredCustomers].sort((a, b) => {
      let comparison = 0;

      switch (sortConfig.key) {
        case "fullName":
          comparison = a.fullName.localeCompare(b.fullName);
          break;

        case "id":
        case "orderCount":
        case "totalSpent":
        case "reservationCount":
          comparison = a[sortConfig.key] - b[sortConfig.key];
          break;

        case "createdAt":
          comparison =
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
      }

      return sortConfig.direction === "asc" ? comparison : -comparison;
    });
  }, [filteredCustomers, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(sortedCustomers.length / pageSize));

  const currentPage = Math.min(page, totalPages);

  const paginatedCustomers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;

    return sortedCustomers.slice(start, start + pageSize);
  }, [sortedCustomers, currentPage, pageSize]);

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, []);

  const handleSort = useCallback((key: string) => {
    if (!isCustomerSortKey(key)) return;

    setSortConfig((current) => ({
      key,
      direction:
        current?.key === key && current.direction === "asc" ? "desc" : "asc",
    }));

    setPage(1);
  }, []);

  const handlePageChange = useCallback((nextPage: number) => {
    setPage(nextPage);
  }, []);

  const handlePageSizeChange = useCallback((size: number) => {
    if (!PAGE_SIZE_OPTIONS.some((option) => option === size)) return;

    setPageSize(size);
    setPage(1);
  }, []);

  return {
    search,
    sortConfig,
    currentPage,
    totalPages,
    pageSize,
    filteredCustomers,
    sortedCustomers,
    paginatedCustomers,
    handleSearchChange,
    handleSort,
    handlePageChange,
    handlePageSizeChange,
  };
}
