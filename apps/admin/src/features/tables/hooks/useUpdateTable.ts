import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { updateTable, type UpdateTableInput } from "../api/apiTables";
import { tablesQueryKey } from "./useTables";

export function useUpdateTable() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (input: UpdateTableInput) => updateTable(input),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: tablesQueryKey,
      });

      toast.success("Table updated successfully.");
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to update table.");
    },
  });

  return {
    update: mutation.mutate,
    isPending: mutation.isPending,
  };
}
