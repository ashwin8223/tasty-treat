"use client";

import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, Mail, MoveRight } from "lucide-react";
import Link from "next/link";
import { useForm, type SubmitHandler } from "react-hook-form";

export type LoginCredentials = {
  email: string;
  password: string;
};

type LoginFormProps = {
  isPending: boolean;
  onSubmit: (credentials: LoginCredentials) => void;
};

export function LoginForm({ isPending, onSubmit }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginCredentials>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const submitForm: SubmitHandler<LoginCredentials> = ({ email, password }) => {
    onSubmit({
      email: email.trim(),
      password,
    });
  };

  return (
    <form onSubmit={handleSubmit(submitForm)} noValidate>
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
        <p className="mb-3 mt-1 text-[10px]" style={{ color: "var(--accent)" }}>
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
        <p className="mb-3 mt-1 text-[10px]" style={{ color: "var(--accent)" }}>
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
  );
}
