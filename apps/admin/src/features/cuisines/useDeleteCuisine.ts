import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteCuisine } from "./apiCuisines";

export function useDeleteCuisine() {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: deleteCuisine,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["cuisines"] }),
        queryClient.invalidateQueries({ queryKey: ["categories"] }),
      ]);

      toast.success("Cuisine deleted successfully.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Unable to delete cuisine.");
    },
  });

  return {
    remove: mutate,
    isPending,
  };
}
