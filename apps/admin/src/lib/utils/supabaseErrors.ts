type SupabaseErrorLike = {
  code?: string;
  message?: string;
  statusCode?: string;
};

export type MutationAction =
  | "create"
  | "update"
  | "delete"
  | "upload"
  | "remove";

const actionLabels: Record<MutationAction, string> = {
  create: "create",
  update: "edit",
  delete: "delete",
  upload: "upload",
  remove: "remove",
};

export function getSupabaseMutationError(
  error: SupabaseErrorLike,
  action: MutationAction,
  resource: string,
): Error {
  const isPermissionError =
    error.code === "42501" ||
    error.statusCode === "403" ||
    error.message?.toLowerCase().includes("row-level security policy");

  if (isPermissionError) {
    return new Error(
      `Demo Mode is read-only. You cannot ${actionLabels[action]} ${resource}.`,
    );
  }

  return new Error(
    error.message || `Unable to ${actionLabels[action]} ${resource}.`,
  );
}
