import { useQuery } from "@tanstack/react-query";
import { getCuisines } from "./apiCuisines";

export const cuisinesQueryKey = ["cuisines"] as const;

export function useCuisines() {
  return useQuery({
    queryKey: cuisinesQueryKey,
    queryFn: getCuisines,
  });
}
