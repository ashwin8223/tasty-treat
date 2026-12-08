import { useQuery } from "@tanstack/react-query";

import { getTables } from "./apiTables";

export const tablesQueryKey = ["tables"] as const;

export function useTables() {
  return useQuery({
    queryKey: tablesQueryKey,
    queryFn: getTables,
  });
}
