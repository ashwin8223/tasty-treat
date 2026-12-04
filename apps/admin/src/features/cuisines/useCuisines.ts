import { useQuery } from "@tanstack/react-query";
import { getCuisines } from "./apiCuisines";

export function useCuisines() {
  return useQuery({
    queryKey: ["cuisines"],
    queryFn: getCuisines,
  });
}
