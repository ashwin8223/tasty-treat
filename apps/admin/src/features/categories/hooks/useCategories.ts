"use client";

import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../api/apiCategories";

export const categoriesQueryKey = ["categories"] as const;

export function useCategories() {
  return useQuery({
    queryKey: categoriesQueryKey,
    queryFn: getCategories,
  });
}
