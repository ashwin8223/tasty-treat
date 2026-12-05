import { NextResponse } from "next/server";
import { createClient } from "@/data/supabase-server";
import { supabase } from "@/data/supabase";

type AuthenticatedUser = {
  id: string;
  email?: string;
  email_confirmed_at?: string;
  user_metadata?: Record<string, unknown>;
};

const CUSTOMER_ACCOUNT_NOT_FOUND =
  "No Tasty Treat account exists for this Google account.";

const CUSTOMER_ACCOUNT_ALREADY_EXISTS =
  "A Tasty Treat account already exists for this Google account.";

const ADMIN_ACCOUNT_ERROR = "ADMIN_ACCOUNT_NOT_ALLOWED";

async function ensureCustomerAppAccess(userId: string) {
  const { data, error } = await supabase
    .from("userRoles")
    .select("role")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    console.error("Account role verification failed:", error);
    throw new Error("Account access could not be verified");
  }

  if (data?.role?.toLowerCase() === "admin") {
    throw new Error(ADMIN_ACCOUNT_ERROR);
  }
}

async function ensureCustomerRecord(
  user: AuthenticatedUser,
  allowCreate: boolean,
) {
  if (!user.email || !user.email_confirmed_at) {
    throw new Error("A verified email address is required");
  }

  // Find an existing customer using the verified email.
  const { data: existingCustomer, error: lookupError } = await supabase
    .from("customers")
    .select("id, authUserId")
    .eq("email", user.email)
    .maybeSingle();

  if (lookupError) {
    console.error("Customer lookup failed:", lookupError);
    throw new Error("Customer account could not be retrieved");
  }

  if (existingCustomer) {
    // Google signup is only for creating a new Tasty Treat account.
    if (allowCreate) {
      throw new Error(CUSTOMER_ACCOUNT_ALREADY_EXISTS);
    }

    // Prevent linking an existing customer to a different account.
    if (
      existingCustomer.authUserId &&
      existingCustomer.authUserId !== user.id
    ) {
      throw new Error("Customer account is already linked to another user");
    }

    // Link the existing customer record if not already linked.
    if (!existingCustomer.authUserId) {
      const { data: updatedCustomer, error: updateError } = await supabase
        .from("customers")
        .update({ authUserId: user.id })
        .eq("id", existingCustomer.id)
        .is("authUserId", null)
        .select("id")
        .maybeSingle();

      if (updateError) {
        console.error("Customer linking failed:", updateError);
        throw new Error("Customer account could not be linked");
      }

      // Another request may have linked the record concurrently.
      if (!updatedCustomer) {
        const { data: linkedCustomer, error: linkedCustomerError } =
          await supabase
            .from("customers")
            .select("id, authUserId")
            .eq("id", existingCustomer.id)
            .single();

        if (linkedCustomerError || linkedCustomer?.authUserId !== user.id) {
          throw new Error("Customer account could not be linked");
        }
      }
    }

    return;
  }

  // Sign-in must never create a new Tasty Treat customer.
  if (!allowCreate) {
    throw new Error(CUSTOMER_ACCOUNT_NOT_FOUND);
  }

  // Only the signup flow can create a new customer record.
  const metadata = user.user_metadata ?? {};

  const fullName =
    (typeof metadata.fullName === "string" && metadata.fullName.trim()) ||
    (typeof metadata.name === "string" && metadata.name.trim()) ||
    (typeof metadata.full_name === "string" && metadata.full_name.trim()) ||
    user.email.split("@")[0];

  const { error: createError } = await supabase.from("customers").insert({
    fullName,
    email: user.email,
    phone: null,
    address: null,
    city: null,
    authUserId: user.id,
  });

  if (createError) {
    console.error("Customer creation failed:", createError);
    throw new Error("Customer account could not be created");
  }
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);

  const code = searchParams.get("code");
  const requestedNext = searchParams.get("next");
  const requestedIntent = searchParams.get("intent");

  const next =
    requestedNext?.startsWith("/") && !requestedNext.startsWith("//")
      ? requestedNext
      : "/menu";

  // Default to signup to preserve existing email signup confirmation
  // callbacks, which do not currently include an intent parameter.
  const intent = requestedIntent === "signin" ? "signin" : "signup";

  if (!code) {
    return NextResponse.redirect(`${origin}/login?error=auth-callback`);
  }

  const supabaseSession = await createClient();

  try {
    // Exchange the authorization code and establish the session.
    const { error: exchangeError } =
      await supabaseSession.auth.exchangeCodeForSession(code);

    if (exchangeError) {
      console.error("Authentication callback failed:", exchangeError);
      return NextResponse.redirect(`${origin}/login?error=auth-callback`);
    }

    // Verify the authenticated user.
    const {
      data: { user },
      error: userError,
    } = await supabaseSession.auth.getUser();

    if (userError || !user) {
      console.error("Authenticated user could not be retrieved:", userError);
      await supabaseSession.auth.signOut();

      return NextResponse.redirect(`${origin}/login?error=auth-callback`);
    }

    // Reject Admin accounts from the Customer application.
    // This check also applies to password recovery callbacks.
    await ensureCustomerAppAccess(user.id);

    // Password recovery establishes a session but should not create
    // or link a customer record.
    if (next !== "/reset-password") {
      await ensureCustomerRecord(user, intent === "signup");
    }

    return NextResponse.redirect(`${origin}${next}`);
  } catch (error) {
    console.error("Authentication callback processing failed:", error);

    // Do not leave a rejected sign-in or signup authenticated.
    await supabaseSession.auth.signOut();

    if (error instanceof Error && error.message === ADMIN_ACCOUNT_ERROR) {
      return NextResponse.redirect(`${origin}/login?error=admin-account`);
    }

    if (
      error instanceof Error &&
      error.message === CUSTOMER_ACCOUNT_NOT_FOUND
    ) {
      return NextResponse.redirect(
        `${origin}/login?error=google-account-not-found`,
      );
    }

    if (
      error instanceof Error &&
      error.message === CUSTOMER_ACCOUNT_ALREADY_EXISTS
    ) {
      return NextResponse.redirect(
        `${origin}/login?error=google-account-exists`,
      );
    }

    return NextResponse.redirect(`${origin}/login?error=customer-provisioning`);
  }
}
