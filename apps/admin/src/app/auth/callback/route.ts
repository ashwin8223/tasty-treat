import { NextRequest, NextResponse } from "next/server";
import { createClient } from "../../../data/supabase-server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const requestedNext = request.nextUrl.searchParams.get("next");

  // Validate the redirect destination.
  let nextUrl = new URL("/", request.url);

  if (requestedNext) {
    try {
      const requestedUrl = new URL(requestedNext, request.url);

      if (requestedUrl.origin === new URL(request.url).origin) {
        nextUrl = requestedUrl;
      }
    } catch {
      // Use the default destination if the URL is invalid.
    }
  }

  if (!code) {
    return NextResponse.redirect(
      new URL("/login?error=auth-callback", request.url),
    );
  }

  const supabase = await createClient();

  // Exchange the recovery code for an authenticated session.
  const { error: exchangeError } =
    await supabase.auth.exchangeCodeForSession(code);

  if (exchangeError) {
    console.error("Admin authentication callback failed:", exchangeError);

    return NextResponse.redirect(
      new URL("/login?error=auth-callback", request.url),
    );
  }

  // Retrieve the authenticated user.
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

  // Verify that the authenticated user has the Admin role.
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

  if (roleData?.role?.toLowerCase() !== "admin") {
    await supabase.auth.signOut();

    return NextResponse.redirect(
      new URL("/login?error=auth-callback", request.url),
    );
  }

  // Continue only after successful Admin verification.
  return NextResponse.redirect(nextUrl);
}
