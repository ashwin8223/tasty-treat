"use client";

import { useMemo, useState } from "react";

import type { TableRecord } from "../api/apiTables";

const DEFAULT_PAGE_SIZE = 10;
const PAGE_SIZE_OPTIONS = [10, 25, 50] as const;

type UseTablesTableOptions = {
  tables: readonly TableRecord[];
};

function formatTableNumber(tableNumber: number | null): string {
  if (tableNumber === null) return "Unnumbered table";

  return `T-${String(tableNumber).padStart(2, "0")}`;
}

export function useTablesTable({ tables }: UseTablesTableOptions) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const filteredTables = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) return tables;

    return tables.filter((table) => {
      const tableLabel = formatTableNumber(table.tableNumber);

      return `${tableLabel} ${table.tableNumber ?? ""} ${
        table.location ?? ""
      } ${table.capacity ?? ""}`
        .toLowerCase()
        .includes(searchValue);
    });
  }, [tables, search]);

  const totalPages = Math.max(1, Math.ceil(filteredTables.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginatedTables = useMemo(() => {
    const start = (currentPage - 1) * pageSize;

    return filteredTables.slice(start, start + pageSize);
  }, [filteredTables, currentPage, pageSize]);

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handlePageSizeChange(size: number) {
    if (!PAGE_SIZE_OPTIONS.some((option) => option === size)) return;

    setPageSize(size);
    setPage(1);
  }

  return {
    search,
    pageSize,
    currentPage,
    totalPages,
    filteredTables,
    paginatedTables,
    handleSearchChange,
    handlePageChange: setPage,
    handlePageSizeChange,
  };
}
