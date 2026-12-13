import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { ADMIN_APP_ROLES, normalizeAdminAppRole } from "@/lib/auth/roles";

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_KEY!,
    {
      cookieOptions: {
        name: "tasty-treat-admin-auth",
      },
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },

        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          supabaseResponse = NextResponse.next({
            request,
          });

          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    },
  );

  const pathname = request.nextUrl.pathname;

  const isLoginPage = pathname === "/login";
  const isForgotPasswordPage = pathname === "/forgot-password";
  const isResetPasswordPage = pathname === "/reset-password";
  const isPasswordRecoveryPage = isForgotPasswordPage || isResetPasswordPage;
  const isUnauthorizedPage = pathname === "/unauthorized";
  const isAuthErrorPage = pathname === "/auth-error";
  const isAuthCallback = pathname === "/auth/callback";
  const isPasswordRecoveryApi = pathname === "/auth/password-recovery";

  // The callback route handles Supabase code exchange independently.
  if (isAuthCallback || isPasswordRecoveryApi) {
    return supabaseResponse;
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    if (isLoginPage || isForgotPasswordPage || isAuthErrorPage) {
      return supabaseResponse;
    }

    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/login";
    redirectUrl.search = "";

    const response = NextResponse.redirect(redirectUrl);

    supabaseResponse.cookies.getAll().forEach((cookie) => {
      response.cookies.set(cookie);
    });

    return response;
  }

  if (isAuthErrorPage) {
    return supabaseResponse;
  }

  const { data: roleData, error: roleError } = await supabase
    .from("userRoles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (roleError) {
    console.error("Admin role verification failed:", roleError);

    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/auth-error";
    redirectUrl.search = "";

    const response = NextResponse.redirect(redirectUrl);

    supabaseResponse.cookies.getAll().forEach((cookie) => {
      response.cookies.set(cookie);
    });

    return response;
  }

  const userRole = normalizeAdminAppRole(roleData?.role);

  if (!userRole) {
    if (isLoginPage || isForgotPasswordPage || isUnauthorizedPage) {
      return supabaseResponse;
    }

    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/unauthorized";
    redirectUrl.search = "";

    const response = NextResponse.redirect(redirectUrl);

    supabaseResponse.cookies.getAll().forEach((cookie) => {
      response.cookies.set(cookie);
    });

    return response;
  }

  // The shared Demo Admin account must never access password recovery pages.
  if (userRole === ADMIN_APP_ROLES.DEMO_ADMIN && isPasswordRecoveryPage) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/";
    redirectUrl.search = "";

    const response = NextResponse.redirect(redirectUrl);

    supabaseResponse.cookies.getAll().forEach((cookie) => {
      response.cookies.set(cookie);
    });

    return response;
  }

  if (isLoginPage || isUnauthorizedPage) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/";
    redirectUrl.search = "";

    const response = NextResponse.redirect(redirectUrl);

    supabaseResponse.cookies.getAll().forEach((cookie) => {
      response.cookies.set(cookie);
    });

    return response;
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|.*\\.(?:ico|svg|png|jpg|jpeg|gif|webp|webmanifest)$).*)",
  ],
};
