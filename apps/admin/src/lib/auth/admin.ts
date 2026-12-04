import "server-only";

import type { User } from "@supabase/supabase-js";
import { createClient } from "../../data/supabase-server";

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
    };

export async function getAdminAuth(): Promise<AdminAuthResult> {
  const supabase = await createClient();

  // 1. Verify the authenticated user.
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

  // 2. Retrieve the user's assigned role.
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

  // 3. Verify Admin authorization.
  if (roleData?.role !== "admin") {
    return {
      status: "unauthorized",
      user,
    };
  }

  return {
    status: "authorized",
    user,
  };
}
