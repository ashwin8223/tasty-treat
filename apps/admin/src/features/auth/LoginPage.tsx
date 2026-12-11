"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  MoveRight,
  Moon,
  Sun,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useForm, type SubmitHandler } from "react-hook-form";

import { useTheme } from "@/components/providers/ThemeContext";
import { useLogin } from "./useLogin";

type LoginFormValues = {
  email: string;
  password: string;
};

export function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  const { resolvedTheme, setPreference } = useTheme();

  const { signIn, isPending } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit: SubmitHandler<LoginFormValues> = ({ email, password }) => {
    signIn(
      {
        email: email.trim(),
        password,
      },
      {
        onSuccess: () => {
          router.replace("/");
          router.refresh();
        },
      },
    );
  };

  const isDark = resolvedTheme === "dark";

  const toggleTheme = () => {
    setPreference(isDark ? "light" : "dark");
  };

  const ThemeIcon = isDark ? Sun : Moon;

  return (
    <main
      className="relative flex min-h-screen items-center justify-center px-4 py-10"
      style={{ background: "var(--app-bg)" }}
    >
      <button
        className="absolute right-6 top-6 grid h-8.75 w-8.75 place-items-center rounded-[9px] border"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
          color: "var(--text-secondary)",
        }}
        onClick={toggleTheme}
        aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
        title={`Switch to ${isDark ? "light" : "dark"} mode`}
        type="button"
      >
        <ThemeIcon size={18} />
      </button>

      <section
        className="w-full max-w-105 rounded-2xl border p-6 shadow-(--shadow) sm:p-9"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mb-8 flex flex-col items-center gap-2">
          <Image
            src={isDark ? "/logo-dark.png" : "/logo-light.png"}
            alt="Tasty Treat logo"
            width={180}
            height={44}
            className="w-38.75 object-contain sm:w-45"
            priority
          />

          <span
            className="text-[9px] font-bold tracking-[.2em]"
            style={{ color: "var(--text-muted)" }}
          >
            ADMIN PORTAL
          </span>
        </div>

        <div className="mb-7 flex flex-col items-center text-center">
          <div
            className="mb-3 grid h-11 w-11 place-items-center rounded-xl"
            style={{
              background: "var(--accent-soft)",
              color: "var(--accent)",
            }}
          >
            <LockKeyhole size={21} />
          </div>

          <h1
            className="m-0 text-2xl font-extrabold tracking-tight"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            Welcome back
          </h1>

          <p
            className="mb-0 mt-2 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            Sign in to manage your restaurant.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <label
            className="mb-2 block text-[11px] font-semibold"
            style={{ color: "var(--text-secondary)" }}
            htmlFor="email"
          >
            Email address
          </label>

          <div
            className="mb-1 flex h-11 items-center gap-2 rounded-lg border px-3 focus-within:ring-2"
            style={{
              borderColor: errors.email ? "var(--accent)" : "var(--border)",
              color: "var(--text-muted)",
            }}
          >
            <Mail size={17} />

            <input
              className="w-full border-0 bg-transparent text-xs outline-none"
              style={{ color: "var(--text-primary)" }}
              id="email"
              type="email"
              placeholder="owner@tastytreat.com"
              autoComplete="username"
              disabled={isPending}
              aria-invalid={!!errors.email}
              {...register("email", {
                required: "Please enter your email address.",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email address.",
                },
              })}
            />
          </div>

          {errors.email && (
            <p
              className="mb-3 mt-1 text-[10px]"
              style={{ color: "var(--accent)" }}
            >
              {errors.email.message}
            </p>
          )}

          <div className="mb-2 mt-4 flex items-center justify-between">
            <label
              className="text-[11px] font-semibold"
              style={{ color: "var(--text-secondary)" }}
              htmlFor="password"
            >
              Password
            </label>

            <Link
              href="/forgot-password"
              className="text-[10px] font-semibold"
              style={{ color: "var(--accent)" }}
            >
              Forgot password?
            </Link>
          </div>

          <div
            className="mb-1 flex h-11 items-center gap-2 rounded-lg border px-3"
            style={{
              borderColor: errors.password ? "var(--accent)" : "var(--border)",
              color: "var(--text-muted)",
            }}
          >
            <LockKeyhole size={17} />

            <input
              className="w-full border-0 bg-transparent text-xs outline-none"
              style={{ color: "var(--text-primary)" }}
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              disabled={isPending}
              aria-invalid={!!errors.password}
              {...register("password", {
                required: "Please enter your password.",
              })}
            />

            <button
              type="button"
              className="border-0 bg-transparent p-1"
              style={{ color: "var(--text-muted)" }}
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              disabled={isPending}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          {errors.password && (
            <p
              className="mb-3 mt-1 text-[10px]"
              style={{ color: "var(--accent)" }}
            >
              {errors.password.message}
            </p>
          )}

          <button
            className="mt-4 flex h-10.75 w-full items-center justify-center gap-2 rounded-lg border-0 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
            style={{ background: "var(--accent)" }}
            type="submit"
            disabled={isPending}
          >
            {isPending ? (
              "Signing in..."
            ) : (
              <>
                Sign in <MoveRight size={17} />
              </>
            )}
          </button>
        </form>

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
