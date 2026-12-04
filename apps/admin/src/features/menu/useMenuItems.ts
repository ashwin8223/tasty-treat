import { useQuery } from "@tanstack/react-query";
import { getMenuItems } from "./apiMenu";

export function useMenuItems() {
  return useQuery({
    queryKey: ["menu"],
    queryFn: getMenuItems,
  });
}
