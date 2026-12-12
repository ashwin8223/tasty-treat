import { RefreshCw } from "lucide-react";

import { SearchInput } from "@/components/ui/SearchInput";
import { Select } from "@/components/ui/Select";

import { statusOptions, type StatusFilter } from "../utils/orderUtils";

type OrdersFiltersProps = {
  search: string;
  statusFilter: StatusFilter;
  totalOrders: number;
  isFetching: boolean;
  onRefresh: () => void;
  onSearchChange: (value: string) => void;
  onStatusFilterChange: (value: StatusFilter) => void;
};

const filterOptions = statusOptions.map((status) => ({
  value: status,
  label: status === "All" ? "All statuses" : status,
}));

export function OrdersFilters({
  search,
  statusFilter,
  totalOrders,
  isFetching,
  onRefresh,
  onSearchChange,
  onStatusFilterChange,
}: OrdersFiltersProps) {
  return (
    <div
      className="flex flex-col justify-between gap-3 border-b p-4 sm:flex-row sm:items-center sm:p-5"
      style={{ borderColor: "var(--border)" }}
    >
      <div>
        <h3 className="m-0 text-sm font-bold">All orders</h3>

        <p
          className="mb-0 mt-1 text-[10px]"
          style={{ color: "var(--text-muted)" }}
        >
          {totalOrders} matching orders
        </p>
      </div>

      <div className="flex w-full min-w-0 flex-col gap-2 sm:w-auto sm:flex-row">
        <div className="flex min-w-0 items-center gap-2">
          <SearchInput
            value={search}
            onChange={onSearchChange}
            placeholder="Search order or customer..."
          />

          <button
            type="button"
            onClick={onRefresh}
            disabled={isFetching}
            title="Refresh orders"
            aria-label="Refresh orders"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border disabled:opacity-50"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
            }}
          >
            <RefreshCw size={15} className={isFetching ? "animate-spin" : ""} />
          </button>
        </div>

        <Select
          value={statusFilter}
          options={filterOptions}
          onChange={onStatusFilterChange}
          ariaLabel="Filter orders by status"
          className="w-full sm:w-40"
        />
      </div>
    </div>
  );
}
