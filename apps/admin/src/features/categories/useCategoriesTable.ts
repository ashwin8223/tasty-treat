"use client";

import { useMemo, useState } from "react";

import type { Category } from "./apiCategories";

const DEFAULT_PAGE_SIZE = 10;
const PAGE_SIZE_OPTIONS = [10, 25, 50] as const;

type UseCategoriesTableOptions = {
  categories: readonly Category[];
};

export function useCategoriesTable({ categories }: UseCategoriesTableOptions) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const filteredCategories = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) return categories;

    return categories.filter((category) =>
      `${category.name ?? ""} ${category.cuisineName ?? ""}`
        .toLowerCase()
        .includes(searchValue),
    );
  }, [categories, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCategories.length / pageSize),
  );

  const currentPage = Math.min(page, totalPages);

  const paginatedCategories = useMemo(() => {
    const start = (currentPage - 1) * pageSize;

    return filteredCategories.slice(start, start + pageSize);
  }, [filteredCategories, currentPage, pageSize]);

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
    filteredCategories,
    paginatedCategories,
    handleSearchChange,
    handlePageChange: setPage,
    handlePageSizeChange,
  };
}
