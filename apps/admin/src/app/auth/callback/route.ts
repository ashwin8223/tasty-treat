import { NextResponse, type NextRequest } from "next/server";

import { createClient } from "@/data/supabase-server";
import { ADMIN_APP_ROLES, normalizeAdminAppRole } from "@/lib/auth/roles";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const requestedNext = request.nextUrl.searchParams.get("next");

  const redirectToLogin = () =>
    NextResponse.redirect(new URL("/login?error=auth-callback", request.url));

  let nextUrl = new URL("/", request.url);

  // Only allow redirects to the same origin.
  if (requestedNext) {
    try {
      const requestedUrl = new URL(requestedNext, request.url);

      if (requestedUrl.origin === new URL(request.url).origin) {
        nextUrl = requestedUrl;
      }
    } catch {
      // Retain the default destination when the requested URL is invalid.
    }
  }

  if (!code) {
    return redirectToLogin();
  }

  const supabase = await createClient();

  const signOutUser = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error(
        "Failed to sign out unauthorized Admin callback user:",
        error,
      );
    }
  };

  const { error: exchangeError } =
    await supabase.auth.exchangeCodeForSession(code);

  if (exchangeError) {
    console.error("Admin authentication callback failed:", exchangeError);

    return redirectToLogin();
  }

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    await signOutUser();

    return redirectToLogin();
  }

  const { data: roleData, error: roleError } = await supabase
    .from("userRoles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (roleError) {
    console.error("Admin callback role verification failed:", roleError);

    await signOutUser();

    return redirectToLogin();
  }

  const role = normalizeAdminAppRole(roleData?.role);

  if (role === null) {
    await signOutUser();

    return redirectToLogin();
  }

  // Demo Admin accounts must never receive password recovery sessions.
  if (
    role === ADMIN_APP_ROLES.DEMO_ADMIN &&
    nextUrl.pathname === "/reset-password"
  ) {
    await signOutUser();

    return redirectToLogin();
  }

  // Both admin and demo_admin can access the Admin application.
  // Their different permissions are enforced separately.
  return NextResponse.redirect(nextUrl);
}
