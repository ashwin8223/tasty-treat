import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteMenuItem } from "../api/apiMenu";
import { menuQueryKey } from "./useMenuItems";

export function useDeleteMenuItem() {
  const queryClient = useQueryClient();

  const { mutate: remove, isPending } = useMutation({
    mutationFn: deleteMenuItem,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: menuQueryKey });
      void queryClient.invalidateQueries({ queryKey: ["categories"] });

      toast.success("Menu item deleted successfully.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Unable to delete menu item.");
    },
  });

  return { remove, isPending };
}
