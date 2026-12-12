"use client";

import { RefreshCw } from "lucide-react";

import { DataTable } from "@/components/ui/DataTable";
import { EmptyRow } from "@/components/ui/EmptyRow";
import { Panel } from "@/components/ui/Panel";
import { SearchInput } from "@/components/ui/SearchInput";
import { TableCell } from "@/components/ui/TableCell";
import { formatCurrency } from "@/lib/utils/formatCurrency";

import { CustomerDetailsPanel } from "./CustomerDetailsPanel";
import { CustomersPagination } from "./CustomersPagination";
import { CustomersSummary } from "./CustomersSummary";

import type { useCustomersPage } from "../hooks/useCustomersPage";

type CustomersContentProps = Pick<
  ReturnType<typeof useCustomersPage>,
  | "customers"
  | "filteredCustomers"
  | "sortedCustomers"
  | "paginatedCustomers"
  | "search"
  | "sortConfig"
  | "currentPage"
  | "totalPages"
  | "pageSize"
  | "isFetching"
  | "selectedCustomer"
  | "handleSearchChange"
  | "handleSort"
  | "handlePageChange"
  | "handlePageSizeChange"
  | "handleSelectCustomer"
  | "handleCloseCustomer"
> & {
  onRefresh: () => void;
};

function formatCustomerId(id: number): string {
  return `CUS-${String(id).padStart(4, "0")}`;
}

function formatDate(value: string): string {
  if (!value) return "—";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      });
}

export function CustomersContent({
  customers,
  filteredCustomers,
  sortedCustomers,
  paginatedCustomers,
  search,
  sortConfig,
  currentPage,
  totalPages,
  pageSize,
  isFetching,
  selectedCustomer,
  handleSearchChange,
  handleSort,
  handlePageChange,
  handlePageSizeChange,
  handleSelectCustomer,
  handleCloseCustomer,
  onRefresh,
}: CustomersContentProps) {
  return (
    <>
      <CustomersSummary customers={customers} />

      <Panel
        title="All customers"
        description={`${filteredCustomers.length} of ${customers.length} customers`}
        toolbar={
          <div className="flex items-center gap-2">
            <SearchInput
              value={search}
              onChange={handleSearchChange}
              placeholder="Search name, email, phone or ID..."
            />

            <button
              type="button"
              onClick={onRefresh}
              disabled={isFetching}
              title="Refresh customers"
              aria-label="Refresh customers"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border disabled:opacity-50"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-secondary)",
              }}
            >
              <RefreshCw
                size={15}
                className={isFetching ? "animate-spin" : ""}
              />
            </button>
          </div>
        }
      >
        <DataTable
          headings={[
            { label: "Customer", sortKey: "fullName" },
            { label: "Customer ID", sortKey: "id" },
            { label: "Orders", sortKey: "orderCount" },
            { label: "Total spent", sortKey: "totalSpent" },
            { label: "Reservations", sortKey: "reservationCount" },
            { label: "Joined", sortKey: "createdAt" },
            "Profile",
          ]}
          sortKey={sortConfig?.key}
          sortDirection={sortConfig?.direction}
          onSort={handleSort}
        >
          {paginatedCustomers.length > 0 ? (
            paginatedCustomers.map((customer) => (
              <tr key={customer.id}>
                <TableCell>
                  <div className="font-bold">{customer.fullName}</div>

                  <div
                    className="mt-1 text-[10px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {customer.email || customer.phone || "No contact details"}
                  </div>
                </TableCell>

                <TableCell>{formatCustomerId(customer.id)}</TableCell>

                <TableCell>{customer.orderCount}</TableCell>

                <TableCell strong>
                  {formatCurrency(customer.totalSpent)}
                </TableCell>

                <TableCell>{customer.reservationCount}</TableCell>

                <TableCell>{formatDate(customer.createdAt)}</TableCell>

                <TableCell>
                  <button
                    type="button"
                    onClick={() => handleSelectCustomer(customer.id)}
                    className="rounded-lg px-3 py-1.5 text-xs font-semibold"
                    style={{
                      background: "var(--surface-hover)",
                      color: "var(--accent)",
                    }}
                  >
                    View profile
                  </button>
                </TableCell>
              </tr>
            ))
          ) : (
            <EmptyRow
              colSpan={7}
              message={
                search
                  ? "No customers match your search."
                  : "No customer records found."
              }
            />
          )}
        </DataTable>

        {sortedCustomers.length > 0 && (
          <CustomersPagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={sortedCustomers.length}
            pageSize={pageSize}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        )}
      </Panel>

      {selectedCustomer && (
        <CustomerDetailsPanel
          customer={selectedCustomer}
          onClose={handleCloseCustomer}
        />
      )}
    </>
  );
}
