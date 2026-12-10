import { useQuery } from "@tanstack/react-query";

import { getContactMessages } from "./apiContactMessages";

export const contactMessagesQueryKey = ["contactMessages"] as const;

export function useContactMessages() {
  return useQuery({
    queryKey: contactMessagesQueryKey,
    queryFn: getContactMessages,
  });
}
