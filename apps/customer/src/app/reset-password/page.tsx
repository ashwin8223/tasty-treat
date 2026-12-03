import type { Metadata } from "next";
import ResetPasswordForm from "@/features/auth/components/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Reset Password",
  description:
    "Create a new password for your Tasty Treat account and securely restore access to your account.",
};

export default function ResetPasswordPage() {
  return <ResetPasswordForm />;
}
