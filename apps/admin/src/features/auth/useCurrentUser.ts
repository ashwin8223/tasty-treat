"use client";

import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "@/data/apiAuth";

export function useCurrentUser() {
  return useQuery({
    queryKey: ["current-admin-user"],
    queryFn: getCurrentUser,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}
