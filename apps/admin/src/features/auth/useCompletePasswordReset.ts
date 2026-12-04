"use client";

import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { completePasswordReset } from "../../data/apiAuth";

export function useCompletePasswordReset() {
  return useMutation({
    mutationFn: completePasswordReset,

    onSuccess: () => {
      toast.success("Password updated successfully.");
    },

    onError: (error) => {
      console.error("Password reset error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to update your password. Please try again.",
      );
    },
  });
}
