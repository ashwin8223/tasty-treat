"use client";

import Link from "next/link";
import { ArrowLeft, LockKeyhole, Mail } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";

import { useRequestPasswordReset } from "./hooks/useResetPassword";

type ForgotPasswordValues = {
  email: string;
};

export function ForgotPasswordPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    defaultValues: {
      email: "",
    },
  });

  const {
    mutate: requestReset,
    isPending,
    isSuccess,
  } = useRequestPasswordReset();

  const onSubmit: SubmitHandler<ForgotPasswordValues> = ({ email }) => {
    requestReset(email.trim());
  };

  return (
    <main
      className="flex min-h-screen items-center justify-center px-4 py-10"
      style={{ background: "var(--app-bg)" }}
    >
      <section
        className="w-full max-w-105 rounded-2xl border p-6 shadow-(--shadow) sm:p-9"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div
          className="mb-6 grid h-11 w-11 place-items-center rounded-xl"
          style={{
            background: "var(--accent-soft)",
            color: "var(--accent)",
          }}
        >
          <LockKeyhole size={21} />
        </div>

        <p
          className="mb-2 text-[10px] font-bold tracking-[.18em]"
          style={{ color: "var(--accent)" }}
        >
          ACCOUNT RECOVERY
        </p>

        <h1
          className="m-0 text-2xl font-extrabold tracking-tight"
          style={{ fontFamily: "Manrope, sans-serif" }}
        >
          Forgot your password?
        </h1>

        {isSuccess ? (
          <>
            <p
              className="mt-3 text-xs leading-6"
              style={{ color: "var(--text-secondary)" }}
            >
              If an account exists with that email address, you will receive
              instructions to reset your password. Please check your inbox.
            </p>

            <Link
              href="/login"
              className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-lg text-xs font-bold"
              style={{
                background: "var(--accent)",
                color: "#fff",
              }}
            >
              <ArrowLeft size={16} />
              Back to Sign In
            </Link>
          </>
        ) : (
          <>
            <p
              className="mt-3 text-xs leading-6"
              style={{ color: "var(--text-secondary)" }}
            >
              Enter your registered Admin email address and we&apos;ll send you
              a link to reset your password.
            </p>

            <form className="mt-6" onSubmit={handleSubmit(onSubmit)} noValidate>
              <label
                htmlFor="email"
                className="mb-2 block text-[11px] font-semibold"
                style={{ color: "var(--text-secondary)" }}
              >
                Email address
              </label>

              <div
                className="flex h-11 items-center gap-2 rounded-lg border px-3"
                style={{
                  borderColor: errors.email ? "var(--red)" : "var(--border)",
                  background: "var(--surface-soft)",
                  color: "var(--text-muted)",
                }}
              >
                <Mail size={17} />

                <input
                  id="email"
                  type="email"
                  placeholder="admin@tastytreat.com"
                  autoComplete="email"
                  disabled={isPending}
                  className="w-full border-0 bg-transparent text-xs outline-none"
                  style={{ color: "var(--text-primary)" }}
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
                <p className="mt-1 text-[11px]" style={{ color: "var(--red)" }}>
                  {errors.email.message}
                </p>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="mt-5 flex h-11 w-full items-center justify-center rounded-lg text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
                style={{ background: "var(--accent)" }}
              >
                {isPending ? "Sending..." : "Send Reset Link"}
              </button>
            </form>

            <p
              className="mt-6 flex items-center justify-center gap-1.5 text-[11px]"
              style={{ color: "var(--text-muted)" }}
            >
              <ArrowLeft size={13} />
              <Link
                href="/login"
                className="font-semibold"
                style={{ color: "var(--accent)" }}
              >
                Back to Sign In
              </Link>
            </p>
          </>
        )}
      </section>
    </main>
  );
}
