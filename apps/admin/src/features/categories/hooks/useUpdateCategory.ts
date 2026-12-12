"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { updateCategory } from "../api/apiCategories";
import { categoriesQueryKey } from "./useCategories";

export function useUpdateCategory() {
  const queryClient = useQueryClient();

  const { mutate: update, isPending } = useMutation({
    mutationFn: updateCategory,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: categoriesQueryKey,
      });

      toast.success("Category updated successfully.");
    },

    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Unable to update category.",
      );
    },
  });

  return { update, isPending };
}
