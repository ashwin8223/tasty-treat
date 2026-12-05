import { useQuery } from "@tanstack/react-query";
import { getReservations } from "./apiReservations";

export function useReservations() {
  return useQuery({
    queryKey: ["reservations"],
    queryFn: getReservations,
  });
}
