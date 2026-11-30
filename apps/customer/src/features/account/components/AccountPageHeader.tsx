import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AccountPageHeader() {
  return (
    <div className="mb-9 flex flex-col gap-3 border-b border-(--border) pb-7 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <span className="eyebrow">YOUR TASTY TREAT ACCOUNT</span>

        <h1 className="mt-3 mb-0 text-[clamp(42px,6vw,66px)] tracking-[-0.07em]">
          My account<span className="text-accent">.</span>
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-6 text-(--muted)">
          Manage your orders, delivery addresses and personal details in one
          place.
        </p>
      </div>

      <Link
        href="/menu"
        className="inline-flex min-h-11 w-fit items-center gap-2 rounded-lg border border-(--border) px-4 text-sm font-semibold text-(--foreground) transition hover:border-(--accent) hover:text-(--accent)"
      >
        Explore menu <ArrowRight size={16} />
      </Link>
    </div>
  );
}
