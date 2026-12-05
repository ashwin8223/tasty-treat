import { useQuery } from "@tanstack/react-query";
import { getOrders } from "./apiOrders";

export function useOrders() {
  return useQuery({
    queryKey: ["orders"],
    queryFn: getOrders,
  });
}
