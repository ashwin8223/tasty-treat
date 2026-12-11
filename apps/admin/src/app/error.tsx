"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw } from "lucide-react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log technical details for debugging without exposing them in the UI.
    console.error("Admin application error:", error);
  }, [error]);

  return (
    <main
      className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-10 text-center"
      style={{
        background: "var(--app-bg)",
        color: "var(--text-primary)",
      }}
    >
      <section
        className="w-full max-w-md rounded-2xl border p-8 shadow-(--shadow) sm:p-10"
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
          <AlertTriangle size={28} />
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
          Something went wrong
        </h1>

        <p
          className="mt-3 text-xs leading-6"
          style={{ color: "var(--text-secondary)" }}
        >
          We encountered an unexpected problem while loading this page.
        </p>

        <p
          className="mt-1 text-xs leading-6"
          style={{ color: "var(--text-secondary)" }}
        >
          Please try again. If the problem continues, contact your
          administrator.
        </p>

        <div className="mt-7 flex flex-col gap-3">
          <button
            type="button"
            onClick={reset}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90"
            style={{ background: "var(--accent)" }}
          >
            <RefreshCw size={15} />
            Try Again
          </button>

          <Link
            href="/"
            className="flex h-11 w-full items-center justify-center rounded-lg border text-xs font-bold transition-opacity hover:opacity-80"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
            }}
          >
            Return to Dashboard
          </Link>
        </div>

        <p className="mt-6 text-[10px]" style={{ color: "var(--text-muted)" }}>
          © 2026 Tasty Treat · Restaurant management
        </p>
      </section>
    </main>
  );
}
