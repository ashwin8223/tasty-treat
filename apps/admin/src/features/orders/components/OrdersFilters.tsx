import { Search } from "lucide-react";
import { Select } from "@/components/ui/Select";
import { statusOptions, type StatusFilter } from "../orderUtils";

interface OrdersFiltersProps {
  search: string;
  statusFilter: StatusFilter;
  totalOrders: number;
  onSearchChange: (value: string) => void;
  onStatusFilterChange: (value: StatusFilter) => void;
}

export function OrdersFilters({
  search,
  statusFilter,
  totalOrders,
  onSearchChange,
  onStatusFilterChange,
}: OrdersFiltersProps) {
  const filterOptions = statusOptions.map((status) => ({
    value: status,
    label: status === "All" ? "All statuses" : status,
  }));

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
        <div
          className="flex h-10 min-w-0 items-center gap-2 rounded-lg border px-3 sm:w-57.5"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-muted)",
          }}
        >
          <Search size={16} className="shrink-0" />

          <input
            className="w-full min-w-0 bg-transparent text-xs outline-none"
            style={{ color: "var(--text-primary)" }}
            placeholder="Search order or customer..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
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
