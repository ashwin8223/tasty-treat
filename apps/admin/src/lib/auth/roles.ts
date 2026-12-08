export const ADMIN_APP_ROLES = {
  ADMIN: "admin",
  DEMO_ADMIN: "demo_admin",
} as const;

export type AdminAppRole =
  (typeof ADMIN_APP_ROLES)[keyof typeof ADMIN_APP_ROLES];

export function normalizeAdminAppRole(
  role: string | null | undefined,
): AdminAppRole | null {
  const normalizedRole = role?.trim().toLowerCase();

  if (
    normalizedRole === ADMIN_APP_ROLES.ADMIN ||
    normalizedRole === ADMIN_APP_ROLES.DEMO_ADMIN
  ) {
    return normalizedRole;
  }

  return null;
}

export function canManageAdminData(role: AdminAppRole): boolean {
  return role === ADMIN_APP_ROLES.ADMIN;
}
