import Link from "next/link";

export default function AuthErrorPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-bold">Authentication Error</h1>

      <p className="mt-3 text-sm text-gray-500">
        We couldn&apos;t verify your Admin permissions.
      </p>

      <p className="mt-1 text-sm text-gray-500">
        Please try again later or contact your administrator.
      </p>

      <Link
        href="/"
        className="mt-6 rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white"
      >
        Try Again
      </Link>
    </main>
  );
}
