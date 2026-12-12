import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { deleteTable } from "../api/apiTables";
import { tablesQueryKey } from "./useTables";

export function useDeleteTable() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (id: number) => deleteTable(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: tablesQueryKey,
      });

      toast.success("Table deleted successfully.");
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to delete table.");
    },
  });

  return {
    remove: mutation.mutate,
    isPending: mutation.isPending,
  };
}
