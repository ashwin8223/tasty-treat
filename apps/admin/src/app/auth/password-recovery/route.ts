import { NextRequest, NextResponse } from "next/server";

import { supabase } from "@/data/supabase";
import { createClient } from "@/data/supabase-server";
import { ADMIN_APP_ROLES } from "@/lib/auth/roles";

const INVALID_ACCOUNT_MESSAGE =
  "No Admin account found with this email address. Please check your email and try again.";

const ERROR_MESSAGE = "Unable to process your request. Please try again.";

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      !("email" in body) ||
      typeof body.email !== "string"
    ) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const email = body.email.trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const { data: usersData, error: usersError } =
      await supabase.auth.admin.listUsers({
        page: 1,
        perPage: 1000,
      });

    if (usersError) {
      console.error("Admin recovery user lookup failed:", usersError);

      return NextResponse.json({ message: ERROR_MESSAGE }, { status: 500 });
    }

    const authUser = usersData.users.find(
      (user) => user.email?.toLowerCase() === email,
    );

    if (!authUser) {
      return NextResponse.json(
        { message: INVALID_ACCOUNT_MESSAGE },
        { status: 404 },
      );
    }

    const { data: roleData, error: roleError } = await supabase
      .from("userRoles")
      .select("role")
      .eq("user_id", authUser.id)
      .maybeSingle();

    if (roleError) {
      console.error("Admin recovery role lookup failed:", roleError);

      return NextResponse.json({ message: ERROR_MESSAGE }, { status: 500 });
    }

    if (roleData?.role !== ADMIN_APP_ROLES.ADMIN) {
      return NextResponse.json(
        { message: INVALID_ACCOUNT_MESSAGE },
        { status: 404 },
      );
    }

    const recoveryClient = await createClient();

    const { error: recoveryError } =
      await recoveryClient.auth.resetPasswordForEmail(email, {
        redirectTo: `${request.nextUrl.origin}/auth/callback?next=${encodeURIComponent("/reset-password")}`,
      });

    if (recoveryError) {
      console.error("Admin recovery email request failed:", recoveryError);

      if (
        recoveryError.status === 429 ||
        recoveryError.code === "over_email_send_rate_limit"
      ) {
        return NextResponse.json(
          {
            message:
              "Too many password recovery requests. Please wait before trying again.",
          },
          { status: 429 },
        );
      }

      return NextResponse.json({ message: ERROR_MESSAGE }, { status: 500 });
    }

    return NextResponse.json({
      message: "Password recovery instructions have been sent to your email.",
    });
  } catch (error) {
    console.error("Admin password recovery failed:", error);

    return NextResponse.json({ message: ERROR_MESSAGE }, { status: 500 });
  }
}
