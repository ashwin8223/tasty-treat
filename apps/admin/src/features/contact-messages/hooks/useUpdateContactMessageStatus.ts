import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { updateContactMessageStatus } from "../api/apiContactMessages";
import type { ContactMessageStatus } from "../types";
import { contactMessagesQueryKey } from "./useContactMessages";

type UpdateContactMessageStatusInput = {
  id: number;
  status: ContactMessageStatus;
};

export function useUpdateContactMessageStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateContactMessageStatusInput) =>
      updateContactMessageStatus(input),

    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: contactMessagesQueryKey,
      });
    },

    onError: (error: Error) => {
      toast.error(error.message || "Unable to update message status.");
    },
  });
}
