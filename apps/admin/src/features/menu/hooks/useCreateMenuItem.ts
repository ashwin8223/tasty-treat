import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createMenuItem } from "../api/apiMenu";
import { menuQueryKey } from "./useMenuItems";

export function useCreateMenuItem() {
  const queryClient = useQueryClient();

  const {
    mutate: create,
    mutateAsync: createAsync,
    isPending,
  } = useMutation({
    mutationFn: createMenuItem,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: menuQueryKey });
      void queryClient.invalidateQueries({ queryKey: ["categories"] });

      toast.success("Menu item created successfully.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Unable to create menu item.");
    },
  });

  return { create, createAsync, isPending };
}
