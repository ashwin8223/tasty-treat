"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "../../data/supabase-client";

const supabase = createClient();

async function getCurrentUser() {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    throw new Error(error.message);
  }

  return user;
}

export function useCurrentUser() {
  return useQuery({
    queryKey: ["current-admin-user"],
    queryFn: getCurrentUser,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}
