import { useQuery } from "@tanstack/react-query";
import { getMenuItems } from "../api/apiMenu";

export const menuQueryKey = ["menu"] as const;

export function useMenuItems() {
  return useQuery({
    queryKey: menuQueryKey,
    queryFn: getMenuItems,
  });
}
