import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { updateOrderStatus } from "../api/apiOrders";
import { ordersQueryKey } from "./useOrders";

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateOrderStatus,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ordersQueryKey,
      });

      toast.success("Order status updated successfully.");
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to update order status.");
    },
  });
}
