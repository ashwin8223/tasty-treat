import { useQuery } from "@tanstack/react-query";
import { getTables } from "./apiTables";

export function useTables() {
  return useQuery({
    queryKey: ["tables"],
    queryFn: getTables,
  });
}
