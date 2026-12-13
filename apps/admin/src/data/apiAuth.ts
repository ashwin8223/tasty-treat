import { createClient } from "./supabase-client";
import {
  ADMIN_APP_ROLES,
  normalizeAdminAppRole,
  type AdminAppRole,
} from "@/lib/auth/roles";

export type { AdminAppRole } from "@/lib/auth/roles";

type LoginData = {
  email: string;
  password: string;
};

const ADMIN_ACCESS_ERROR =
  "This account is not authorized to access the Admin application.";

const ROLE_VERIFICATION_ERROR =
  "Your Admin access could not be verified. Please try again.";

const DEMO_PASSWORD_ERROR =
  "Password changes are disabled for the public Demo Admin account.";

// Verify Admin application access and retrieve the user's role.

async function ensureAdminAccess(userId: string): Promise<AdminAppRole> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("userRoles")
    .select("role")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    await supabase.auth.signOut();
    throw new Error(ROLE_VERIFICATION_ERROR);
  }

  const role = normalizeAdminAppRole(data?.role);

  if (!role) {
    await supabase.auth.signOut();
    throw new Error(ADMIN_ACCESS_ERROR);
  }

  return role;
}

// Admin and Demo Admin login.

export async function login({ email, password }: LoginData) {
  const supabase = createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw new Error(error.message);

  if (!data.user) {
    await supabase.auth.signOut();
    throw new Error(ADMIN_ACCESS_ERROR);
  }

  await ensureAdminAccess(data.user.id);

  return data;
}

// Sign in specifically as Demo Admin.

export async function loginAsDemo() {
  const email = process.env.NEXT_PUBLIC_DEMO_EMAIL?.trim();
  const password = process.env.NEXT_PUBLIC_DEMO_PASSWORD;

  if (!email || !password) {
    throw new Error("Demo login is currently unavailable.");
  }

  const supabase = createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new Error("Demo login is currently unavailable. Please try again.");
  }

  if (!data.user) {
    await supabase.auth.signOut();
    throw new Error("Unable to authenticate the Demo account.");
  }

  const role = await ensureAdminAccess(data.user.id);

  if (role !== ADMIN_APP_ROLES.DEMO_ADMIN) {
    await supabase.auth.signOut();

    throw new Error("The configured account is not a Demo Admin account.");
  }

  return data;
}

// Current authenticated user.

export async function getCurrentUser() {
  const supabase = createClient();

  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

  if (sessionError) throw new Error(sessionError.message);

  if (!sessionData.session) return null;

  const { data, error } = await supabase.auth.getUser();

  if (error) throw new Error(error.message);

  if (!data.user) return null;

  await ensureAdminAccess(data.user.id);

  return data.user;
}

// Update the authenticated administrator's display name.

export async function updateAdminProfile(fullName: string) {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error("Unable to verify your account. Please sign in again.");
  }

  const role = await ensureAdminAccess(user.id);

  if (role !== ADMIN_APP_ROLES.ADMIN) {
    throw new Error("Profile updates are unavailable for Demo Admin.");
  }

  const normalizedName = fullName.trim();

  if (!normalizedName) {
    throw new Error("Please enter your name.");
  }

  if (normalizedName.length > 80) {
    throw new Error("Name cannot exceed 80 characters.");
  }

  const { data, error } = await supabase.auth.updateUser({
    data: {
      full_name: normalizedName,
    },
  });

  if (error) {
    throw new Error(error.message);
  }

  return data.user;
}

// Retrieve the authenticated user's Admin application role.

export async function getCurrentUserRole(): Promise<AdminAppRole | null> {
  const supabase = createClient();

  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

  if (sessionError) throw new Error(sessionError.message);

  if (!sessionData.session) return null;

  const { data, error } = await supabase.auth.getUser();

  if (error) throw new Error(error.message);

  if (!data.user) return null;

  return ensureAdminAccess(data.user.id);
}

// Admin logout.

export async function logout() {
  const supabase = createClient();

  const { error } = await supabase.auth.signOut();

  if (error) throw new Error(error.message);
}

// Update password.
// Demo Admin accounts cannot change the shared demo password.

export async function updatePassword(
  currentPassword: string,
  newPassword: string,
) {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user?.email) {
    throw new Error("Unable to verify your account. Please sign in again.");
  }

  const role = await ensureAdminAccess(user.id);

  if (role === ADMIN_APP_ROLES.DEMO_ADMIN) {
    throw new Error(DEMO_PASSWORD_ERROR);
  }

  if (!currentPassword || !newPassword) {
    throw new Error("Please complete all password fields.");
  }

  if (newPassword.length < 8 || newPassword.length > 72) {
    throw new Error(
      "Your new password must contain between 8 and 72 characters.",
    );
  }

  if (currentPassword === newPassword) {
    throw new Error(
      "Your new password must be different from your current password.",
    );
  }

  // Verify the current password.
  const { error: verificationError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: currentPassword,
  });

  if (verificationError) {
    throw new Error("Your current password is incorrect.");
  }

  // Update the authenticated user's password.
  const { error: updateError } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (updateError) {
    throw new Error(updateError.message);
  }
}

// Request password recovery email.
// Only accounts with the Admin role are eligible.

export async function requestPasswordReset(email: string) {
  const normalizedEmail = email.trim().toLowerCase();

  const response = await fetch("/auth/password-recovery", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: normalizedEmail,
    }),
  });

  const result: unknown = await response.json();

  if (
    typeof result === "object" &&
    result !== null &&
    "message" in result &&
    typeof result.message === "string"
  ) {
    if (!response.ok) {
      throw new Error(result.message);
    }

    return result;
  }

  if (!response.ok) {
    throw new Error("Unable to process your request. Please try again.");
  }

  return result;
}

// Complete password recovery.
// Demo Admin accounts cannot reset the shared demo password.

export async function completePasswordReset(password: string) {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error("Your recovery session is invalid or has expired.");
  }

  const role = await ensureAdminAccess(user.id);

  if (role === ADMIN_APP_ROLES.DEMO_ADMIN) {
    await supabase.auth.signOut();

    throw new Error(DEMO_PASSWORD_ERROR);
  }

  const { data, error } = await supabase.auth.updateUser({
    password,
  });

  if (error) throw new Error(error.message);

  // Clear the recovery session so the Admin must sign in with the new password.
  const { error: signOutError } = await supabase.auth.signOut({
    scope: "local",
  });

  if (signOutError) {
    console.error("Recovery session sign-out failed:", signOutError);
  }

  return data;
}
