import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { createTable, type TableInput } from "../api/apiTables";
import { tablesQueryKey } from "./useTables";

export function useCreateTable() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (input: TableInput) => createTable(input),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: tablesQueryKey,
      });

      toast.success("Table created successfully.");
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to create table.");
    },
  });

  return {
    create: mutation.mutate,
    isPending: mutation.isPending,
  };
}
