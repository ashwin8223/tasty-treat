"use client";

import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { updatePassword } from "../../data/apiAuth";

interface UpdatePasswordData {
  currentPassword: string;
  newPassword: string;
}

export function useUpdatePassword() {
  return useMutation({
    mutationFn: ({ currentPassword, newPassword }: UpdatePasswordData) =>
      updatePassword(currentPassword, newPassword),

    onSuccess: () => {
      toast.success("Password changed successfully.");
    },

    onError: (error) => {
      console.error("Password update error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to change your password. Please try again.",
      );
    },
  });
}
