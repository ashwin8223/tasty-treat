import { useQuery } from "@tanstack/react-query";
import { getReservationManagementRole } from "./apiReservationManagement";

export function useReservationRole() {
  return useQuery({
    queryKey: ["reservation-management-role"],
    queryFn: getReservationManagementRole,
  });
}
