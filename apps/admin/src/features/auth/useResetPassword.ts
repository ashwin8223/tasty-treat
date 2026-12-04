"use client";

import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { requestPasswordReset } from "../../data/apiAuth";

export function useRequestPasswordReset() {
  return useMutation({
    mutationFn: requestPasswordReset,

    onSuccess: () => {
      toast.success("Password reset instructions requested successfully.");
    },

    onError: (error) => {
      console.error("Password recovery request error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to send the password reset email. Please try again.",
      );
    },
  });
}
