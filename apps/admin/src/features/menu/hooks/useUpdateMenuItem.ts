import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateMenuItem } from "../api/apiMenu";
import { menuQueryKey } from "./useMenuItems";

export function useUpdateMenuItem() {
  const queryClient = useQueryClient();

  const {
    mutate: update,
    mutateAsync: updateAsync,
    isPending,
  } = useMutation({
    mutationFn: updateMenuItem,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: menuQueryKey });
      void queryClient.invalidateQueries({ queryKey: ["categories"] });

      toast.success("Menu item updated successfully.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Unable to update menu item.");
    },
  });

  return { update, updateAsync, isPending };
}
