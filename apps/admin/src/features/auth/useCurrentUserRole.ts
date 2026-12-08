"use client";

import { useQuery } from "@tanstack/react-query";

import { getCurrentUserRole } from "@/data/apiAuth";

export function useCurrentUserRole() {
  return useQuery({
    queryKey: ["current-admin-user-role"],
    queryFn: getCurrentUserRole,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}
