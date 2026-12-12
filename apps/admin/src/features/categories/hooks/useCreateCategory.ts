"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { createCategory } from "../api/apiCategories";
import { categoriesQueryKey } from "./useCategories";

export function useCreateCategory() {
  const queryClient = useQueryClient();

  const { mutate: create, isPending } = useMutation({
    mutationFn: createCategory,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: categoriesQueryKey,
      });

      toast.success("Category created successfully.");
    },

    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Unable to create category.",
      );
    },
  });

  return { create, isPending };
}
