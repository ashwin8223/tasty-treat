import { useQuery } from "@tanstack/react-query";
import { getAvailableTables } from "./apiAvailableTables";

interface UseAvailableTablesOptions {
  date: string;
  startTime: string;
  endTime: string;
  guestCount: number;
  excludeReservationId?: number;
}

export function useAvailableTables({
  date,
  startTime,
  endTime,
  guestCount,
  excludeReservationId,
}: UseAvailableTablesOptions) {
  return useQuery({
    queryKey: [
      "available-tables",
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
