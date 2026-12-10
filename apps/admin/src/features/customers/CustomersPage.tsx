"use client";

import { useCallback, useState } from "react";
import { RefreshCw } from "lucide-react";

import { DataTable } from "@/components/ui/DataTable";
import { EmptyRow } from "@/components/ui/EmptyRow";
import { PageHeading } from "@/components/ui/PageHeading";
import { Panel } from "@/components/ui/Panel";
import { SearchInput } from "@/components/ui/SearchInput";
import { TableCell } from "@/components/ui/TableCell";
import { formatCurrency } from "@/lib/utils/formatCurrency";

import { CustomerDetailsPanel } from "./components/CustomerDetailsPanel";
import { CustomersPagination } from "./components/CustomersPagination";
import { CustomersSummary } from "./components/CustomersSummary";
import { useCustomers } from "./useCustomers";

import type { Customer } from "./types";
import { useCustomersTable } from "./useCustomersTable";

const EMPTY_CUSTOMERS: Customer[] = [];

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

export function CustomersPage() {
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(
    null,
  );

  const { data, isLoading, isError, error, refetch, isFetching } =
    useCustomers();

  const customers = data?.customers ?? EMPTY_CUSTOMERS;
  const isRestricted = data?.access === "restricted";

  const {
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
  } = useCustomersTable({ customers });

  const selectedCustomer = customers.find(
    (customer) => customer.id === selectedCustomerId,
  );

  const handleCloseCustomer = useCallback(() => {
    setSelectedCustomerId(null);
  }, []);

  return (
    <div>
      <PageHeading
        title="Customer management"
        description="View customer profiles, purchase activity and reservation history."
      />

      {isRestricted ? (
        <div
          className="rounded-xl border p-5"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <h3 className="font-bold">Customer data restricted</h3>
          <p
            className="mt-1 text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            Customer records and personal information are not available in Demo
            Mode.
          </p>
          <p
            className="mt-3 text-xs font-semibold"
            style={{ color: "var(--accent)" }}
          >
            DEMO MODE — READ ONLY
          </p>
        </div>
      ) : (
        <>
          <CustomersSummary customers={customers} isLoading={isLoading} />

          <Panel
            title="All customers"
            description={
              isLoading
                ? "Loading customer records..."
                : `${filteredCustomers.length} of ${customers.length} customers`
            }
            toolbar={
              <div className="flex items-center gap-2">
                <SearchInput
                  value={search}
                  onChange={handleSearchChange}
                  placeholder="Search name, email, phone or ID..."
                />

                <button
                  type="button"
                  onClick={() => refetch()}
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
            {isError ? (
              <div className="p-6 text-center">
                <p className="font-semibold text-red-500">
                  Unable to load customers
                </p>
                <p
                  className="mt-2 text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {error instanceof Error ? error.message : "Unexpected error."}
                </p>
                <button
                  type="button"
                  onClick={() => refetch()}
                  className="mt-4 rounded-lg px-4 py-2 text-sm font-semibold"
                  style={{ background: "var(--accent)", color: "white" }}
                >
                  Try again
                </button>
              </div>
            ) : (
              <>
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
                  {isLoading ? (
                    <EmptyRow
                      colSpan={7}
                      message="Loading customer records..."
                    />
                  ) : paginatedCustomers.length > 0 ? (
                    paginatedCustomers.map((customer) => (
                      <tr key={customer.id}>
                        <TableCell>
                          <div className="font-bold">{customer.fullName}</div>
                          <div
                            className="mt-1 text-[10px]"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {customer.email ||
                              customer.phone ||
                              "No contact details"}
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
                            onClick={() => setSelectedCustomerId(customer.id)}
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

                {!isLoading && sortedCustomers.length > 0 && (
                  <CustomersPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={sortedCustomers.length}
                    pageSize={pageSize}
                    onPageChange={handlePageChange}
                    onPageSizeChange={handlePageSizeChange}
                  />
                )}
              </>
            )}
          </Panel>

          {selectedCustomer && (
            <CustomerDetailsPanel
              customer={selectedCustomer}
              onClose={handleCloseCustomer}
            />
          )}
        </>
      )}
    </div>
  );
}
