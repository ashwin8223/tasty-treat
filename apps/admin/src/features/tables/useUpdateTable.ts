import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { updateTable } from "./apiTables";
import type { UpdateTableInput } from "./apiTables";

export function useUpdateTable() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (input: UpdateTableInput) => updateTable(input),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["tables"],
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
