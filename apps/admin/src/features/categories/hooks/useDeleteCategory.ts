"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { deleteCategory } from "../api/apiCategories";
import { categoriesQueryKey } from "./useCategories";

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  const { mutate: remove, isPending } = useMutation({
    mutationFn: deleteCategory,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: categoriesQueryKey,
      });

      toast.success("Category deleted successfully.");
    },

    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Unable to delete category.",
      );
    },
  });

  return { remove, isPending };
}
