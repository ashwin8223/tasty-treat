import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateOrderStatus, type UpdatableOrderStatus } from "./apiOrders";

interface UpdateOrderStatusInput {
  orderId: number;
  status: UpdatableOrderStatus;
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateOrderStatusInput) => updateOrderStatus(input),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["orders"],
      });

      toast.success("Order status updated successfully.");
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to update order status.");
    },
  });
}
