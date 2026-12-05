"use client";

import { createClient } from "./supabase-client";

const supabase = createClient();

// Types

type SignupData = {
  fullName: string;
  email: string;
  password: string;
};

type LoginData = {
  email: string;
  password: string;
};

type GoogleAuthIntent = "signin" | "signup";

const ADMIN_ACCOUNT_ERROR =
  "This is an Admin account. Please sign in through the Admin application.";

const ROLE_VERIFICATION_ERROR =
  "Your account access could not be verified. Please try again.";

// Customer application access verification

async function ensureCustomerAppAccess(userId: string) {
  const { data, error } = await supabase
    .from("userRoles")
    .select("role")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    await supabase.auth.signOut();
    throw new Error(ROLE_VERIFICATION_ERROR);
  }

  if (data?.role?.toLowerCase() === "admin") {
    await supabase.auth.signOut();
    throw new Error(ADMIN_ACCOUNT_ERROR);
  }
}

// User registration

export async function signup({ fullName, email, password }: SignupData) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        fullName,
      },
      emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent("/menu")}`,
    },
  });

  if (error) throw new Error(error.message);

  // Detect existing accounts when Supabase returns an obfuscated user.
  if (data.user && data.user.identities?.length === 0) {
    throw new Error(
      "An account with this email already exists. Please sign in instead.",
    );
  }

  // Verify access if Supabase immediately establishes a session.
  if (data.user && data.session) {
    await ensureCustomerAppAccess(data.user.id);
  }

  return data;
}

// User login

export async function login({ email, password }: LoginData) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw new Error(error.message);

  if (data.user) {
    await ensureCustomerAppAccess(data.user.id);
  }

  return data;
}

// Google authentication

export async function loginWithGoogle(
  callbackUrl = "/menu",
  intent: GoogleAuthIntent = "signin",
) {
  const redirectTo = new URL("/auth/callback", window.location.origin);

  redirectTo.searchParams.set("next", callbackUrl);
  redirectTo.searchParams.set("intent", intent);

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: redirectTo.toString(),
    },
  });

  if (error) throw new Error(error.message);

  return data;
}

// Current user

export async function getCurrentUser() {
  const { data: sessionData } = await supabase.auth.getSession();

  if (!sessionData.session) return null;

  const { data, error } = await supabase.auth.getUser();

  if (error) throw new Error(error.message);

  if (!data.user) return null;

  await ensureCustomerAppAccess(data.user.id);

  return data.user;
}

// User logout

export async function logout() {
  const { error } = await supabase.auth.signOut();

  if (error) throw new Error(error.message);
}

// Password reset

export async function resetPassword(email: string) {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent("/reset-password")}`,
  });

  if (error) throw new Error(error.message);

  return data;
}

// Password update (password recovery)

export async function updatePassword(password: string) {
  const { data, error } = await supabase.auth.updateUser({
    password,
  });

  if (error) throw new Error(error.message);

  return data;
}

// Change password (authenticated account)

export async function changePassword(
  currentPassword: string,
  newPassword: string,
) {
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

  const { data: userData, error: userError } = await supabase.auth.getUser();

  if (userError || !userData.user?.email) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  await ensureCustomerAppAccess(userData.user.id);

  // Verify the current password.
  const { error: verifyError } = await supabase.auth.signInWithPassword({
    email: userData.user.email,
    password: currentPassword,
  });

  if (verifyError) {
    throw new Error("Your current password is incorrect.");
  }

  // Update the authenticated user's password.
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
