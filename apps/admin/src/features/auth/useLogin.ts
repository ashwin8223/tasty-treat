"use client";

import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { login } from "../../data/apiAuth";

export function useLogin() {
  const { mutate: signIn, isPending } = useMutation({
    mutationFn: login,

    onSuccess: () => {
      toast.success("Signed in successfully.");
    },

    onError: (error) => {
      console.error("Login error:", error);

      toast.error(
        error instanceof TypeError
          ? "Unable to connect. Please check your internet connection."
          : "Invalid email address or password. Please try again.",
      );
    },
  });

  return {
    signIn,
    isPending,
  };
}
