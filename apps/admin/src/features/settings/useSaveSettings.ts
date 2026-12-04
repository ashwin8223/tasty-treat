import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { saveSettings } from "./apiSettings";
import type { SaveSettingsInput } from "./apiSettings";

export function useSaveSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: SaveSettingsInput) => saveSettings(input),

    onSuccess: async (_data, variables) => {
      await queryClient.invalidateQueries({
        queryKey: ["settings"],
      });

      toast.success(
        variables.id === null
          ? "Restaurant settings created successfully."
          : "Restaurant settings updated successfully.",
      );
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to save restaurant settings.");
    },
  });
}
