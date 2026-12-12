"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { updateAdminProfile } from "@/data/apiAuth";

export function useUpdateAdminProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAdminProfile,

    onSuccess: (user) => {
      queryClient.setQueryData(["current-admin-user"], user);
      toast.success("Profile updated successfully.");
    },

    onError: (error) => {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to update your profile. Please try again.",
      );
    },
  });
}
