import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { updateReservationStatus } from "../api/apiReservations";
import { availableTablesQueryKey } from "./useAvailableTables";
import { reservationsQueryKey } from "./useReservations";
import type { UpdatableReservationStatus } from "../types";

type UpdateReservationStatusInput = {
  reservationId: number;
  status: UpdatableReservationStatus;
};

export function useUpdateReservationStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ reservationId, status }: UpdateReservationStatusInput) =>
      updateReservationStatus({ reservationId, status }),

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: reservationsQueryKey,
        }),
        queryClient.invalidateQueries({
          queryKey: availableTablesQueryKey,
        }),
      ]);

      toast.success("Reservation status updated.");
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to update reservation status.");
    },
  });
}
