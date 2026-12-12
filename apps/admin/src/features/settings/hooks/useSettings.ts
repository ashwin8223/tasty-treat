import { useQuery } from "@tanstack/react-query";

import { getSettings } from "../api/apiSettings";

export const settingsQueryKey = ["settings"] as const;

export function useSettings(enabled = true) {
  return useQuery({
    queryKey: settingsQueryKey,
    queryFn: getSettings,
    enabled,
  });
}
