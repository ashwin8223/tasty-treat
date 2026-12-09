import { useQuery } from "@tanstack/react-query";

import { getReservations } from "./apiReservations";

export const reservationsQueryKey = ["reservations"] as const;

export function useReservations() {
  return useQuery({
    queryKey: reservationsQueryKey,
    queryFn: getReservations,
  });
}
