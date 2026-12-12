"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { useForm, useWatch, type SubmitHandler } from "react-hook-form";

import { useCompletePasswordReset } from "./hooks/useCompletePasswordReset";

type ResetPasswordValues = {
  password: string;
  confirmPassword: string;
};

export function ResetPasswordPage() {
  const [showPasswords, setShowPasswords] = useState(false);

  const router = useRouter();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    mode: "onBlur",
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const password = useWatch({
    control,
    name: "password",
  });

  const { mutate: completeReset, isPending } = useCompletePasswordReset();

  const onSubmit: SubmitHandler<ResetPasswordValues> = ({ password }) => {
    completeReset(password, {
      onSuccess: () => {
        router.replace("/login?password-reset=success");
        router.refresh();
      },
    });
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
          Reset your password
        </h1>

        <p
          className="mt-3 text-xs leading-6"
          style={{ color: "var(--text-secondary)" }}
        >
          Choose a new password for your Admin account.
        </p>

        <form className="mt-6" onSubmit={handleSubmit(onSubmit)} noValidate>
          <label
            htmlFor="password"
            className="mb-2 block text-[11px] font-semibold"
            style={{ color: "var(--text-secondary)" }}
          >
            New password
          </label>

          <div
            className="flex h-11 items-center gap-2 rounded-lg border px-3"
            style={{
              borderColor: errors.password ? "var(--red)" : "var(--border)",
              background: "var(--surface-soft)",
              color: "var(--text-muted)",
            }}
          >
            <LockKeyhole size={16} />

            <input
              id="password"
              type={showPasswords ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Enter your new password"
              className="w-full border-0 bg-transparent text-xs outline-none"
              style={{ color: "var(--text-primary)" }}
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
              disabled={isPending}
              {...register("password", {
                required: "Please enter your new password.",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters.",
                },
                maxLength: {
                  value: 72,
                  message: "Password cannot exceed 72 characters.",
                },
              })}
            />

            <button
              type="button"
              onClick={() => setShowPasswords((value) => !value)}
              className="border-0 bg-transparent p-1"
              style={{ color: "var(--text-muted)" }}
              aria-label={showPasswords ? "Hide passwords" : "Show passwords"}
              disabled={isPending}
            >
              {showPasswords ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          {errors.password && (
            <p
              id="password-error"
              className="mt-1 text-[11px]"
              style={{ color: "var(--red)" }}
            >
              {errors.password.message}
            </p>
          )}

          <label
            htmlFor="confirmPassword"
            className="mb-2 mt-4 block text-[11px] font-semibold"
            style={{ color: "var(--text-secondary)" }}
          >
            Confirm new password
          </label>

          <div
            className="flex h-11 items-center gap-2 rounded-lg border px-3"
            style={{
              borderColor: errors.confirmPassword
                ? "var(--red)"
                : "var(--border)",
              background: "var(--surface-soft)",
              color: "var(--text-muted)",
            }}
          >
            <LockKeyhole size={16} />

            <input
              id="confirmPassword"
              type={showPasswords ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Confirm your new password"
              className="w-full border-0 bg-transparent text-xs outline-none"
              style={{ color: "var(--text-primary)" }}
              aria-invalid={!!errors.confirmPassword}
              aria-describedby={
                errors.confirmPassword ? "confirm-password-error" : undefined
              }
              disabled={isPending}
              {...register("confirmPassword", {
                required: "Please confirm your new password.",
                validate: (value) =>
                  value === password || "Passwords do not match.",
              })}
            />
          </div>

          {errors.confirmPassword && (
            <p
              id="confirm-password-error"
              className="mt-1 text-[11px]"
              style={{ color: "var(--red)" }}
            >
              {errors.confirmPassword.message}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="mt-5 flex h-11 w-full items-center justify-center rounded-lg text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
            style={{ background: "var(--accent)" }}
          >
            {isPending ? "Updating..." : "Update Password"}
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
      </section>
    </main>
  );
}
