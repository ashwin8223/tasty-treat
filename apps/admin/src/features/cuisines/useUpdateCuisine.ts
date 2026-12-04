import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateCuisine } from "./apiCuisines";

export function useUpdateCuisine() {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: updateCuisine,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["cuisines"] }),
        queryClient.invalidateQueries({ queryKey: ["categories"] }),
      ]);

      toast.success("Cuisine updated successfully.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Unable to update cuisine.");
    },
  });

  return {
    update: mutate,
    isPending,
  };
}
