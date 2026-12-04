import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createCuisine } from "./apiCuisines";

export function useCreateCuisine() {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: createCuisine,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["cuisines"] }),
        queryClient.invalidateQueries({ queryKey: ["categories"] }),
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
