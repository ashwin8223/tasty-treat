import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/data/supabase-server";
import { ADMIN_APP_ROLES, normalizeAdminAppRole } from "@/lib/auth/roles";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const requestedNext = request.nextUrl.searchParams.get("next");

  let nextUrl = new URL("/", request.url);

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
    return NextResponse.redirect(
      new URL("/login?error=auth-callback", request.url),
    );
  }

  const supabase = await createClient();

  const { error: exchangeError } =
    await supabase.auth.exchangeCodeForSession(code);

  if (exchangeError) {
    console.error("Admin authentication callback failed:", exchangeError);

    return NextResponse.redirect(
      new URL("/login?error=auth-callback", request.url),
    );
  }

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    await supabase.auth.signOut();

    return NextResponse.redirect(
      new URL("/login?error=auth-callback", request.url),
    );
  }

  const { data: roleData, error: roleError } = await supabase
    .from("userRoles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (roleError) {
    console.error("Admin callback role verification failed:", roleError);

    await supabase.auth.signOut();

    return NextResponse.redirect(
      new URL("/login?error=auth-callback", request.url),
    );
  }

  const role = normalizeAdminAppRole(roleData?.role);

  if (role !== ADMIN_APP_ROLES.ADMIN) {
    await supabase.auth.signOut();

    return NextResponse.redirect(
      new URL("/login?error=auth-callback", request.url),
    );
  }

  return NextResponse.redirect(nextUrl);
}
