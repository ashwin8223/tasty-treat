"use client";

import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { login, loginAsDemo } from "@/data/apiAuth";

const ADMIN_ACCESS_ERROR =
  "This account is not authorized to access the Admin application.";

const ROLE_VERIFICATION_ERROR =
  "Your Admin access could not be verified. Please try again.";

export function useLogin() {
  const loginMutation = useMutation({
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

  const demoLoginMutation = useMutation({
    mutationFn: loginAsDemo,

    onSuccess: () => {
      toast.success("Welcome to the Tasty Treat Demo!");
    },

    onError: (error) => {
      console.error("Demo login error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to access Demo Mode. Please try again.",
      );
    },
  });

  return {
    signIn: loginMutation.mutate,
    signInAsDemo: demoLoginMutation.mutate,
    isPending: loginMutation.isPending || demoLoginMutation.isPending,
  };
}
