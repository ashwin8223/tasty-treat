"use client";

import { useState } from "react";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  MoveRight,
  Monitor,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const { resolvedTheme, preference, setPreference } = useTheme();
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "Preview only: Supabase owner authentication will be connected during the integration phase.",
    );
  }
  const cycleTheme = () =>
    setPreference(
      preference === "system"
        ? resolvedTheme === "dark"
          ? "light"
          : "dark"
        : preference === "light"
          ? "dark"
          : "system",
    );
  const ThemeIcon =
    preference === "system" ? Monitor : resolvedTheme === "dark" ? Moon : Sun;
  return (
    <main
      className="relative flex min-h-screen items-center justify-center px-4 py-10"
      style={{ background: "var(--app-bg)" }}
    >
      <button
        className="absolute right-6 top-6 grid h-[35px] w-[35px] place-items-center rounded-[9px] border"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
          color: "var(--text-secondary)",
        }}
        onClick={cycleTheme}
        aria-label="Toggle theme"
      >
        <ThemeIcon size={18} />
      </button>
      <section
        className="w-full max-w-[420px] rounded-2xl border p-6 shadow-[var(--shadow)] sm:p-9"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div className="mb-8 flex flex-col items-center gap-2">
          <img
            src="/tasty-treat-logo-placeholder.svg"
            alt="Tasty Treat logo placeholder"
            className="w-[155px] object-contain sm:w-[180px]"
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
            style={{ background: "var(--accent-soft)", color: "var(--accent)" }}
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
        <form onSubmit={handleSubmit}>
          <label
            className="mb-2 block text-[11px] font-semibold"
            style={{ color: "var(--text-secondary)" }}
            htmlFor="email"
          >
            Email address
          </label>
          <div
            className="mb-4 flex h-11 items-center gap-2 rounded-lg border px-3 focus-within:ring-2"
            style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
          >
            <Mail size={17} />
            <input
              className="w-full border-0 bg-transparent text-xs outline-none"
              style={{ color: "var(--text-primary)" }}
              id="email"
              type="email"
              placeholder="owner@tastytreat.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="username"
            />
          </div>
          <div className="mb-2 flex items-center justify-between">
            <label
              className="text-[11px] font-semibold"
              style={{ color: "var(--text-secondary)" }}
              htmlFor="password"
            >
              Password
            </label>
            <button
              type="button"
              className="border-0 bg-transparent text-[10px]"
              style={{ color: "var(--accent)" }}
              onClick={() =>
                setMessage("Password reset will be connected to Supabase Auth.")
              }
            >
              Forgot password?
            </button>
          </div>
          <div
            className="mb-4 flex h-11 items-center gap-2 rounded-lg border px-3"
            style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
          >
            <LockKeyhole size={17} />
            <input
              className="w-full border-0 bg-transparent text-xs outline-none"
              style={{ color: "var(--text-primary)" }}
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              autoComplete="current-password"
            />
            <button
              type="button"
              className="border-0 bg-transparent p-1"
              style={{ color: "var(--text-muted)" }}
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
          {message && (
            <p
              className="mb-3 -mt-1 rounded-md p-2 text-[10px] leading-relaxed"
              style={{
                background: "var(--accent-soft)",
                color: "var(--accent)",
              }}
              role="status"
            >
              {message}
            </p>
          )}
          <button
            className="mt-1 flex h-[43px] w-full items-center justify-center gap-2 rounded-lg border-0 text-xs font-bold text-white"
            style={{ background: "var(--accent)" }}
            type="submit"
          >
            Sign in <MoveRight size={17} />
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
        className="absolute bottom-[18px] text-[10px]"
        style={{ color: "var(--text-muted)" }}
      >
        © 2026 Tasty Treat · Restaurant management
      </div>
    </main>
  );
}
