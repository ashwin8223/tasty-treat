"use client";

import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { login } from "@/data/apiAuth";

const ADMIN_ACCESS_ERROR =
  "This account is not authorized to access the Admin application.";

const ROLE_VERIFICATION_ERROR =
  "Your Admin access could not be verified. Please try again.";

export function useLogin() {
  const { mutate: signIn, isPending } = useMutation({
    mutationFn: login,

    onSuccess: () => {
      toast.success("Signed in successfully.");
    },

    onError: (error) => {
      console.error("Login error:", error);

      if (error instanceof TypeError) {
        toast.error(
          "Unable to connect. Please check your internet connection.",
        );
        return;
      }

      if (
        error instanceof Error &&
        (error.message === ADMIN_ACCESS_ERROR ||
          error.message === ROLE_VERIFICATION_ERROR)
      ) {
        toast.error(error.message);
        return;
      }

      toast.error("Invalid email address or password. Please try again.");
    },
  });

  return {
    signIn,
    isPending,
  };
}
