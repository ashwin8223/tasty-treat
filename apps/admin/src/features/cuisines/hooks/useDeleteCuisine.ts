import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { categoriesQueryKey } from "@/features/categories/hooks/useCategories";
import { deleteCuisine } from "../api/apiCuisines";
import { cuisinesQueryKey } from "./useCuisines";

export function useDeleteCuisine() {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: deleteCuisine,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: cuisinesQueryKey }),
        queryClient.invalidateQueries({ queryKey: categoriesQueryKey }),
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
