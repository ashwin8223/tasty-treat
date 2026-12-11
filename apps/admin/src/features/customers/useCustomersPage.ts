import { useCallback, useState } from "react";

import { useCustomers } from "./useCustomers";
import { useCustomersTable } from "./useCustomersTable";

import type { Customer } from "./types";

const EMPTY_CUSTOMERS: Customer[] = [];

export function useCustomersPage() {
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(
    null,
  );

  const customersQuery = useCustomers();

  const customers = customersQuery.data?.customers ?? EMPTY_CUSTOMERS;
  const isRestricted = customersQuery.data?.access === "restricted";

  const table = useCustomersTable({ customers });

  const selectedCustomer = customers.find(
    (customer) => customer.id === selectedCustomerId,
  );

  const handleSelectCustomer = useCallback((customerId: number) => {
    setSelectedCustomerId(customerId);
  }, []);

  const handleCloseCustomer = useCallback(() => {
    setSelectedCustomerId(null);
  }, []);

  return {
    ...table,

    customers,
    isRestricted,

    selectedCustomer,

    isLoading: customersQuery.isLoading,
    isError: customersQuery.isError,
    error: customersQuery.error,
    refetch: customersQuery.refetch,
    isFetching: customersQuery.isFetching,

    handleSelectCustomer,
    handleCloseCustomer,
  };
}
