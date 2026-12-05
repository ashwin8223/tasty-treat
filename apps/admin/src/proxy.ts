import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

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
  const isUnauthorizedPage = pathname === "/unauthorized";
  const isAuthErrorPage = pathname === "/auth-error";
  const isAuthCallback = pathname === "/auth/callback";

  // 1. Allow the Supabase callback to exchange its recovery code.
  // The callback route handles the session exchange itself.
  if (isAuthCallback) {
    return supabaseResponse;
  }

  // 2. Verify the authenticated user.
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  // 3. Allow unauthenticated users to access public authentication pages.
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

  // 4. Allow authenticated users to access the authentication error page.
  if (isAuthErrorPage) {
    return supabaseResponse;
  }

  // 5. Verify the user's role.
  const { data: roleData, error: roleError } = await supabase
    .from("userRoles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  // 6. Handle role verification failures.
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

  // 7. Recognize full Admin and restricted Demo Admin accounts.
  const userRole = roleData?.role?.toLowerCase();

  const isAdmin = userRole === "admin";
  const isDemoAdmin = userRole === "demo_admin";
  const hasAdminAppAccess = isAdmin || isDemoAdmin;

  // 8. Reject accounts without an authorized Admin application role.
  if (!hasAdminAppAccess) {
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

  // 9. Redirect both Admin and Demo Admin users away from login
  // and unauthorized pages.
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
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
