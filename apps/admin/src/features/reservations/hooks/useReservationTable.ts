import { useMemo, useState } from "react";

import type { ReservationStatusFilter } from "../utils/reservationUtils";
import { pageSizeOptions } from "../utils/reservationUtils";
import type { Reservation, ReservationStatus } from "../types";

type SortKey = "id" | "guest" | "date" | "party" | "table" | "status";

type SortConfig = {
  key: SortKey;
  direction: "asc" | "desc";
};

type UseReservationTableOptions = {
  reservations: Reservation[];
};

const statusPriority: Record<ReservationStatus, number> = {
  Pending: 1,
  Confirmed: 2,
  Completed: 3,
  Rejected: 4,
  Cancelled: 5,
  Unknown: 99,
};

const sortKeys = new Set<string>([
  "id",
  "guest",
  "date",
  "party",
  "table",
  "status",
]);

function isSortKey(key: string): key is SortKey {
  return sortKeys.has(key);
}

export function useReservationTable({
  reservations,
}: UseReservationTableOptions) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ReservationStatusFilter>("All");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(pageSizeOptions[0]);
  const [sort, setSort] = useState<SortConfig | null>(null);

  const filtered = useMemo(
    () =>
      reservations.filter(
        (item) =>
          `${item.guest} ${item.id}`
            .toLowerCase()
            .includes(search.trim().toLowerCase()) &&
          (status === "All" || item.status === status),
      ),
    [reservations, search, status],
  );

  const sorted = useMemo(() => {
    if (!sort) return filtered;

    return [...filtered].sort((a, b) => {
      let result = 0;

      switch (sort.key) {
        case "id":
        case "guest":
        case "table":
          result = String(a[sort.key] ?? "").localeCompare(
            String(b[sort.key] ?? ""),
            undefined,
            { numeric: true, sensitivity: "base" },
          );
          break;

        case "status":
          result = statusPriority[a.status] - statusPriority[b.status];
          break;

        case "date":
          result = `${a.date} ${a.startTime}`.localeCompare(
            `${b.date} ${b.startTime}`,
          );
          break;

        case "party":
          result = (a.party ?? 0) - (b.party ?? 0);
          break;
      }

      return sort.direction === "asc" ? result : -result;
    });
  }, [filtered, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginated = sorted.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleStatusChange(value: ReservationStatusFilter) {
    setStatus(value);
    setPage(1);
  }

  function handleSort(key: string) {
    if (!isSortKey(key)) return;

    setSort((current) => ({
      key,
      direction:
        current?.key === key && current.direction === "asc" ? "desc" : "asc",
    }));

    setPage(1);
  }

  function handlePageSizeChange(size: number) {
    setPageSize(size);
    setPage(1);
  }

  return {
    search,
    status,
    page: currentPage,
    pageSize,
    sort,
    totalReservations: sorted.length,
    totalPages,
    paginated,
    handleSearchChange,
    handleStatusChange,
    handleSort,
    handlePageChange: setPage,
    handlePageSizeChange,
  };
}
