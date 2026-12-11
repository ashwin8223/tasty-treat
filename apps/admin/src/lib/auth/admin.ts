import "server-only";

import type { User } from "@supabase/supabase-js";

import { createClient } from "@/data/supabase-server";
import { normalizeAdminAppRole, type AdminAppRole } from "@/lib/auth/roles";

type AdminAuthResult =
  | {
      status: "unauthenticated";
      user: null;
    }
  | {
      status: "unauthorized";
      user: User;
    }
  | {
      status: "error";
      user: User;
    }
  | {
      status: "authorized";
      user: User;
      role: AdminAppRole;
    };

export async function getAdminAuth(): Promise<AdminAuthResult> {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      status: "unauthenticated",
      user: null,
    };
  }

  const { data: roleData, error: roleError } = await supabase
    .from("userRoles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (roleError) {
    console.error("Admin role verification failed:", roleError);

    return {
      status: "error",
      user,
    };
  }

  const role = normalizeAdminAppRole(roleData?.role);

  if (!role) {
    return {
      status: "unauthorized",
      user,
    };
  }

  return {
    status: "authorized",
    user,
    role,
  };
}
