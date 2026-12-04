import { NextRequest, NextResponse } from "next/server";
import { createClient } from "../../../data/supabase-server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const requestedNext = request.nextUrl.searchParams.get("next");

  const next =
    requestedNext?.startsWith("/") && !requestedNext.startsWith("//")
      ? requestedNext
      : "/";

  if (!code) {
    return NextResponse.redirect(
      new URL("/login?error=auth-callback", request.url),
    );
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    console.error("Admin authentication callback failed:", error);

    return NextResponse.redirect(
      new URL("/login?error=auth-callback", request.url),
    );
  }

  return NextResponse.redirect(new URL(next, request.url));
}
