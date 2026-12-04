"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { logout as logoutApi } from "../../data/apiAuth";

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate: logout, isPending } = useMutation({
    mutationFn: logoutApi,

    onSuccess: () => {
      queryClient.clear();

      toast.success("Signed out successfully.");

      router.replace("/login");
      router.refresh();
    },

    onError: (error) => {
      console.error("Logout error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to sign out. Please try again.",
      );
    },
  });

  return {
    logout,
    isPending,
  };
}
