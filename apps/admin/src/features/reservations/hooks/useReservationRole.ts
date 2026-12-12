import { useQuery } from "@tanstack/react-query";

import { getReservationManagementRole } from "../api/apiReservationManagement";

export const reservationRoleQueryKey = ["reservation-management-role"] as const;

export function useReservationRole() {
  return useQuery({
    queryKey: reservationRoleQueryKey,
    queryFn: getReservationManagementRole,
  });
}
