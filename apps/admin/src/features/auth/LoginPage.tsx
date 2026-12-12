"use client";

import { useRouter } from "next/navigation";

import { useTheme } from "@/components/providers/ThemeContext";
import { useLogin } from "./hooks/useLogin";

import { LoginBrand } from "./components/LoginBrand";
import { DemoLoginButton } from "./components/DemoLoginButton";
import { LoginForm } from "./components/LoginForm";
import type { LoginCredentials } from "./types";
import { LoginThemeToggle } from "./components/LoginThemeToggle";

export function LoginPage() {
  const router = useRouter();

  const { resolvedTheme } = useTheme();

  const { signIn, signInAsDemo, isPending } = useLogin();

  const isDark = resolvedTheme === "dark";

  function navigateToDashboard() {
    router.replace("/");
    router.refresh();
  }

  function handleLogin(credentials: LoginCredentials) {
    signIn(credentials, {
      onSuccess: navigateToDashboard,
    });
  }

  function handleDemoLogin() {
    signInAsDemo(undefined, {
      onSuccess: navigateToDashboard,
    });
  }

  return (
    <main
      className="relative flex min-h-screen items-center justify-center px-4 py-10"
      style={{ background: "var(--app-bg)" }}
    >
      <LoginThemeToggle />

      <section
        className="w-full max-w-105 rounded-2xl border p-6 shadow-(--shadow) sm:p-9"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <LoginBrand isDark={isDark} />

        <LoginForm isPending={isPending} onSubmit={handleLogin} />

        <DemoLoginButton isPending={isPending} onClick={handleDemoLogin} />

        <p
          className="mb-0 mt-5 text-center text-[10px]"
          style={{ color: "var(--text-muted)" }}
        >
          This portal is restricted to authorized restaurant owners.
        </p>
      </section>

      <div
        className="absolute bottom-4.5 text-[10px]"
        style={{ color: "var(--text-muted)" }}
      >
        © 2026 Tasty Treat · Restaurant management
      </div>
    </main>
  );
}
