import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateReservationTables } from "./apiReservationTables";

export function useUpdateReservationTables() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateReservationTables,

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["reservations"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["available-tables"],
        }),
      ]);

      toast.success("Table assignments updated.");
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to update table assignments.");
    },
  });
}
