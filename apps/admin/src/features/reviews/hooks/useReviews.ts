import { useQuery } from "@tanstack/react-query";

import { getReviews } from "../api/apiReviews";

export const reviewsQueryKey = ["reviews"] as const;

export function useReviews() {
  return useQuery({
    queryKey: reviewsQueryKey,
    queryFn: getReviews,
  });
}
