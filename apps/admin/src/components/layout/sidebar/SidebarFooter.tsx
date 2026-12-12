"use client";

import Link from "next/link";
import { CircleHelp, Loader2, LogOut } from "lucide-react";

import { useLogout } from "@/features/auth/hooks/useLogout";

type SidebarFooterProps = {
  collapsed: boolean;
};

export function SidebarFooter({ collapsed }: SidebarFooterProps) {
  const { logout, isPending } = useLogout();

  return (
    <div className="border-t pt-3" style={{ borderColor: "var(--border)" }}>
      <Link
        className={`my-1 flex h-10.25 items-center gap-3 rounded-lg px-3 font-medium ${
          collapsed ? "lg:justify-center lg:px-0" : ""
        }`}
        style={{ color: "var(--text-secondary)" }}
        href="mailto:support@tastytreat.example"
        title={collapsed ? "Help & support" : undefined}
      >
        <CircleHelp size={18} aria-hidden="true" />

        <span className={collapsed ? "lg:hidden" : ""}>Help &amp; support</span>
      </Link>

      <button
        type="button"
        className={`my-1 flex h-10.25 w-full items-center gap-3 rounded-lg border-0 bg-transparent px-3 text-left font-medium transition-colors hover:bg-(--accent-soft) disabled:cursor-not-allowed disabled:opacity-60 ${
          collapsed ? "lg:justify-center lg:px-0" : ""
        }`}
        style={{ color: "var(--text-secondary)" }}
        onClick={() => logout()}
        disabled={isPending}
        title={collapsed ? "Sign out" : undefined}
      >
        {isPending ? (
          <Loader2 size={18} className="animate-spin" aria-hidden="true" />
        ) : (
          <LogOut size={18} aria-hidden="true" />
        )}

        <span className={collapsed ? "lg:hidden" : ""}>
          {isPending ? "Signing out..." : "Sign out"}
        </span>
      </button>

      <div
        className={`px-2.5 pt-3 text-[10px] ${collapsed ? "lg:hidden" : ""}`}
        style={{ color: "var(--text-muted)" }}
      >
        Tasty Treat Admin
        <span className="mt-1 block">Starter preview · v0.1</span>
      </div>
    </div>
  );
}
