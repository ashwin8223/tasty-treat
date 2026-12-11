import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export default function AuthErrorPage() {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
      style={{
        background: "var(--app-bg)",
        color: "var(--text-primary)",
      }}
    >
      <div
        className="mb-5 grid h-14 w-14 place-items-center rounded-2xl"
        style={{
          background: "var(--accent-soft)",
          color: "var(--accent)",
        }}
      >
        <ShieldAlert size={28} />
      </div>

      <span
        className="text-[9px] font-bold tracking-[.2em]"
        style={{ color: "var(--text-muted)" }}
      >
        ADMIN PORTAL
      </span>

      <h1
        className="mt-3 text-2xl font-extrabold tracking-tight"
        style={{ fontFamily: "Manrope, sans-serif" }}
      >
        Authentication Error
      </h1>

      <p className="mt-3 text-sm" style={{ color: "var(--text-secondary)" }}>
        We couldn&apos;t verify your Admin permissions.
      </p>

      <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
        Please try again later or contact your administrator.
      </p>

      <Link
        href="/login"
        className="mt-7 flex h-11 w-full max-w-64 items-center justify-center rounded-lg text-xs font-bold transition-opacity hover:opacity-90"
        style={{
          background: "var(--accent)",
          color: "#ffffff",
        }}
      >
        Return to Login
      </Link>

      <p className="mt-6 text-[10px]" style={{ color: "var(--text-muted)" }}>
        © 2026 Tasty Treat · Restaurant management
      </p>
    </main>
  );
}
