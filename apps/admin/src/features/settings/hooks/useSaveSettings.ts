import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { saveSettings, type SaveSettingsInput } from "../api/apiSettings";
import { settingsQueryKey } from "./useSettings";

export function useSaveSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: SaveSettingsInput) => saveSettings(input),

    onSuccess: async (_data, variables) => {
      await queryClient.invalidateQueries({
        queryKey: settingsQueryKey,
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
