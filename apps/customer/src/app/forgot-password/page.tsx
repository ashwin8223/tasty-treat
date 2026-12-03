import type { Metadata } from "next";
import ForgotPasswordForm from "@/features/auth/components/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot Password",
  description:
    "Forgot your Tasty Treat account password? Request a password reset link to securely regain access to your account.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
