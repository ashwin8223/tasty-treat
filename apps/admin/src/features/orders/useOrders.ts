import { useQuery } from "@tanstack/react-query";

import { getOrders } from "./apiOrders";

export const ordersQueryKey = ["orders"] as const;

export function useOrders() {
  return useQuery({
    queryKey: ordersQueryKey,
    queryFn: getOrders,
  });
}
