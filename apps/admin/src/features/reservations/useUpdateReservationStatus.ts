import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateReservationStatus } from "./apiReservations";
import type { UpdatableReservationStatus } from "./types";

export function useUpdateReservationStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      reservationId,
      status,
    }: {
      reservationId: number;
      status: UpdatableReservationStatus;
    }) => updateReservationStatus({ reservationId, status }),

    onSuccess: () => {
      toast.success("Reservation status updated successfully");
      queryClient.invalidateQueries({
        queryKey: ["reservations"],
      });
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to update reservation status");
    },
  });
}
