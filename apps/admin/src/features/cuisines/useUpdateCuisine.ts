import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { categoriesQueryKey } from "../categories/useCategories";
import { updateCuisine } from "./apiCuisines";
import { cuisinesQueryKey } from "./useCuisines";

export function useUpdateCuisine() {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: updateCuisine,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: cuisinesQueryKey }),
        queryClient.invalidateQueries({ queryKey: categoriesQueryKey }),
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
