import { useQuery } from "@tanstack/react-query";

import { getAvailableTables } from "../api/apiAvailableTables";

type UseAvailableTablesOptions = {
  date: string;
  startTime: string;
  endTime: string;
  guestCount: number;
  excludeReservationId?: number;
};

export const availableTablesQueryKey = ["available-tables"] as const;

export function useAvailableTables({
  date,
  startTime,
  endTime,
  guestCount,
  excludeReservationId,
}: UseAvailableTablesOptions) {
  return useQuery({
    queryKey: [
      ...availableTablesQueryKey,
      date,
      startTime,
      endTime,
      guestCount,
      excludeReservationId,
    ],
    queryFn: () =>
      getAvailableTables({
        date,
        startTime,
        endTime,
        guestCount,
        excludeReservationId,
      }),
    enabled:
      Boolean(date && startTime && endTime) &&
      Number.isInteger(guestCount) &&
      guestCount > 0,
    staleTime: 30_000,
  });
}
