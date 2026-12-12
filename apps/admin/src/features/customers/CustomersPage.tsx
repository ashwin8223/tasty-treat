"use client";

import { Eye, XCircle } from "lucide-react";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { PageHeading } from "@/components/ui/PageHeading";

import { CustomersContent } from "./components/CustomersContent";
import { useCustomersPage } from "./hooks/useCustomersPage";

export function CustomersPage() {
  const {
    customers,
    filteredCustomers,
    sortedCustomers,
    paginatedCustomers,

    search,
    sortConfig,
    currentPage,
    totalPages,
    pageSize,

    isLoading,
    isError,
    error,
    refetch,
    isFetching,

    isReadOnly,

    selectedCustomer,

    handleSearchChange,
    handleSort,
    handlePageChange,
    handlePageSizeChange,
    handleSelectCustomer,
    handleCloseCustomer,
  } = useCustomersPage();

  return (
    <div className="min-w-0">
      <PageHeading
        title="Customer management"
        description="View customer profiles, purchase activity and reservation history."
      />

      {isReadOnly && !isLoading && !isError && (
        <div
          className="mb-5 flex items-center gap-2 rounded-lg border px-4 py-3 text-xs"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
        >
          <Eye size={15} />
          <span>
            Demo Mode · Customer information is available in read-only mode.
          </span>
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
          <LoadingSpinner size="lg" label="Loading customers..." />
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
            Unable to load customers
          </p>

          <p
            className="mb-0 mt-1 text-[10px]"
            style={{ color: "var(--text-muted)" }}
          >
            {error instanceof Error
              ? error.message
              : "Something went wrong while fetching customers."}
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
        <CustomersContent
          customers={customers}
          filteredCustomers={filteredCustomers}
          sortedCustomers={sortedCustomers}
          paginatedCustomers={paginatedCustomers}
          search={search}
          sortConfig={sortConfig}
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          isFetching={isFetching}
          selectedCustomer={selectedCustomer}
          handleSearchChange={handleSearchChange}
          handleSort={handleSort}
          handlePageChange={handlePageChange}
          handlePageSizeChange={handlePageSizeChange}
          handleSelectCustomer={handleSelectCustomer}
          handleCloseCustomer={handleCloseCustomer}
          onRefresh={() => void refetch()}
        />
      )}
    </div>
  );
}
