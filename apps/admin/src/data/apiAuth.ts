import { createClient } from "./supabase-client";

type LoginData = {
  email: string;
  password: string;
};

// Admin login

export async function login({ email, password }: LoginData) {
  const supabase = createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw new Error(error.message);

  return data;
}

// Current authenticated user

export async function getCurrentUser() {
  const supabase = createClient();

  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

  if (sessionError) throw new Error(sessionError.message);

  if (!sessionData.session) return null;

  const { data, error } = await supabase.auth.getUser();

  if (error) throw new Error(error.message);

  return data.user;
}

// Admin logout

export async function logout() {
  const supabase = createClient();

  const { error } = await supabase.auth.signOut();

  if (error) throw new Error(error.message);
}

// Update password

export async function updatePassword(
  currentPassword: string,
  newPassword: string,
) {
  const supabase = createClient();

  // Get the currently authenticated user.
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user?.email) {
    throw new Error("Unable to verify your account. Please sign in again.");
  }

  // Verify the current password.
  const { error: verificationError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: currentPassword,
  });

  if (verificationError) {
    throw new Error("Your current password is incorrect.");
  }

  // Update the password.
  const { error: updateError } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (updateError) {
    throw new Error(updateError.message);
  }
}

// Request password recovery email
export async function requestPasswordReset(email: string) {
  const supabase = createClient();

  const { data, error } = await supabase.auth.resetPasswordForEmail(
    email.trim(),
    {
      redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent("/reset-password")}`,
    },
  );

  if (error) throw new Error(error.message);

  return data;
}

// Complete password recovery
export async function completePasswordReset(password: string) {
  const supabase = createClient();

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
