import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { createTable } from "./apiTables";
import type { TableInput } from "./apiTables";

export function useCreateTable() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (input: TableInput) => createTable(input),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["tables"],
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
