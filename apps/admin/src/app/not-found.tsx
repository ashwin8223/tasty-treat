import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="text-2xl font-extrabold">Page not found</h1>

      <p style={{ color: "var(--text-secondary)" }}>
        The requested admin page does not exist.
      </p>

      <Link href="/" className="font-bold" style={{ color: "var(--accent)" }}>
        Return to dashboard
      </Link>
    </main>
  );
}
