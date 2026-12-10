"use client";

import { ArrowRight, LogOut, Settings, UserCircle } from "lucide-react";

import { useLogout } from "@/features/auth/useLogout";

type TopbarProfileDropdownProps = {
  displayName: string;
  email: string;
  initials: string;
  isUserLoading: boolean;
  onNavigateToSettings: () => void;
};

export function TopbarProfileDropdown({
  displayName,
  email,
  initials,
  isUserLoading,
  onNavigateToSettings,
}: TopbarProfileDropdownProps) {
  const { logout, isPending: isLoggingOut } = useLogout();

  return (
    <div
      className="absolute right-0 top-12 z-40 w-64 overflow-hidden rounded-xl border shadow-(--shadow)"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="border-b p-4" style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center gap-3">
          <span
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-extrabold"
            style={{
              background: "var(--accent-soft)",
              color: "var(--accent)",
            }}
            aria-hidden="true"
          >
            {initials}
          </span>

          <div className="min-w-0">
            <p className="m-0 truncate text-sm font-bold">{displayName}</p>

            <p
              className="mb-0 mt-1 truncate text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              {isUserLoading
                ? "Loading account..."
                : email || "Email unavailable"}
            </p>
          </div>
        </div>

        <div
          className="mt-3 text-[10px] font-semibold"
          style={{ color: "var(--text-muted)" }}
        >
          ADMINISTRATOR ACCOUNT
        </div>
      </div>

      <div className="p-1.5">
        <button
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-medium transition-colors hover:bg-(--accent-soft)"
          style={{ color: "var(--text-secondary)" }}
          onClick={onNavigateToSettings}
          type="button"
        >
          <Settings size={16} aria-hidden="true" />
          Settings
          <ArrowRight size={14} className="ml-auto" aria-hidden="true" />
        </button>

        <button
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-medium transition-colors hover:bg-(--accent-soft)"
          style={{ color: "var(--text-secondary)" }}
          onClick={onNavigateToSettings}
          type="button"
        >
          <UserCircle size={16} aria-hidden="true" />
          Account settings
        </button>

        <div
          className="my-1 border-t"
          style={{ borderColor: "var(--border)" }}
        />

        <button
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold transition-colors hover:bg-(--accent-soft) disabled:cursor-not-allowed disabled:opacity-60"
          style={{ color: "var(--danger, var(--text-secondary))" }}
          onClick={() => logout()}
          disabled={isLoggingOut}
          type="button"
        >
          <LogOut size={16} aria-hidden="true" />
          {isLoggingOut ? "Signing out..." : "Sign out"}
        </button>
      </div>
    </div>
  );
}
