import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { categoriesQueryKey } from "@/features/categories/hooks/useCategories";
import { createCuisine } from "../api/apiCuisines";
import { cuisinesQueryKey } from "./useCuisines";

export function useCreateCuisine() {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: createCuisine,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: cuisinesQueryKey }),
        queryClient.invalidateQueries({ queryKey: categoriesQueryKey }),
      ]);

      toast.success("Cuisine created successfully.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Unable to create cuisine.");
    },
  });

  return {
    create: mutate,
    isPending,
  };
}
