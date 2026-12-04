import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <main
      className="flex min-h-screen items-center justify-center px-6 py-10"
      style={{
        background: "var(--app-bg)",
        color: "var(--text-primary)",
      }}
    >
      <section
        className="w-full max-w-110 rounded-2xl border p-8 text-center shadow-(--shadow) sm:p-10"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div
          className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl"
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
          Access Denied
        </h1>

        <p
          className="mt-3 text-xs leading-6"
          style={{ color: "var(--text-secondary)" }}
        >
          You do not have permission to access the Tasty Treat Admin Portal.
        </p>

        <p
          className="mt-2 text-xs leading-6"
          style={{ color: "var(--text-secondary)" }}
        >
          Please contact the restaurant administrator if you believe this is a
          mistake.
        </p>

        <Link
          href="/login"
          className="mt-7 flex h-11 w-full items-center justify-center rounded-lg text-xs font-bold transition-opacity hover:opacity-90"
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
      </section>
    </main>
  );
}
