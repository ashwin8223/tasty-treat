import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { deleteContactMessage } from "../api/apiContactMessages";
import { contactMessagesQueryKey } from "./useContactMessages";

export function useDeleteContactMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteContactMessage,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: contactMessagesQueryKey,
      });

      toast.success("Contact message deleted successfully.");
    },

    onError: (error: Error) => {
      toast.error(error.message || "Unable to delete contact message.");
    },
  });
}
