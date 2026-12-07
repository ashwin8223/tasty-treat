"use client";

import { updatePassword } from "@/data/apiAuth";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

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
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to change your password. Please try again.",
      );
    },
  });
}
