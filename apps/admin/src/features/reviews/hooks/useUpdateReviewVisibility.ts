import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { updateReviewVisibility } from "../api/apiReviews";
import { reviewsQueryKey } from "./useReviews";

export function useUpdateReviewVisibility() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateReviewVisibility,

    onSuccess: async (_, variables) => {
      await queryClient.invalidateQueries({
        queryKey: reviewsQueryKey,
      });

      toast.success(
        variables.isVisible
          ? "Review restored successfully."
          : "Review hidden successfully.",
      );
    },

    onError: (error: Error) => {
      toast.error(error.message || "Unable to update review visibility.");
    },
  });
}
