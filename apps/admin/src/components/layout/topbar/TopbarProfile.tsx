"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  LogOut,
  Settings,
  UserCircle,
} from "lucide-react";
import { useCurrentUser } from "../../../features/auth/useCurrentUser";
import { useLogout } from "../../../features/auth/useLogout";

export function TopbarProfile() {
  const router = useRouter();
  const profileRef = useRef<HTMLDivElement>(null);

  const [profileOpen, setProfileOpen] = useState(false);

  const { data: user, isLoading: isUserLoading } = useCurrentUser();
  const { logout, isPending: isLoggingOut } = useLogout();

  const metadata = user?.user_metadata as Record<string, unknown> | undefined;

  const fullName =
    (typeof metadata?.full_name === "string" && metadata.full_name) ||
    (typeof metadata?.name === "string" && metadata.name) ||
    "";

  const email = user?.email ?? "";

  const displayName =
    fullName ||
    (email ? email.split("@")[0] : "") ||
    (isUserLoading ? "Loading..." : "Admin user");

  const initials = displayName
    .split(/[\s._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  useEffect(() => {
    function handleOutsideClick(event: PointerEvent) {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);

    return () =>
      document.removeEventListener("pointerdown", handleOutsideClick);
  }, []);

  function navigateToSettings() {
    setProfileOpen(false);
    router.push("/settings");
  }

  return (
    <div className="relative" ref={profileRef}>
      <button
        className="flex items-center gap-2 rounded-lg border-0 bg-transparent py-1 pl-1.5 text-left"
        onClick={() => setProfileOpen((open) => !open)}
        aria-label="Open user profile menu"
        aria-expanded={profileOpen}
        type="button"
      >
        <span
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-extrabold"
          style={{
            background: "var(--accent-soft)",
            color: "var(--accent)",
          }}
        >
          {initials || "A"}
        </span>

        <span className="hidden min-w-0 sm:block">
          <strong className="block max-w-32 truncate text-xs">
            {displayName}
          </strong>

          <span
            className="mt-1 block text-[10px]"
            style={{ color: "var(--text-muted)" }}
          >
            Administrator
          </span>
        </span>

        <ChevronDown
          size={14}
          className="hidden sm:block"
          style={{ color: "var(--text-muted)" }}
        />
      </button>

      {profileOpen && (
        <div
          className="absolute right-0 top-12 z-40 w-64 overflow-hidden rounded-xl border shadow-(--shadow)"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <div
            className="border-b p-4"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="flex items-center gap-3">
              <span
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-extrabold"
                style={{
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                {initials || "A"}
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
              onClick={navigateToSettings}
              type="button"
            >
              <Settings size={16} />
              Settings
              <ArrowRight size={14} className="ml-auto" />
            </button>

            <button
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-medium transition-colors hover:bg-(--accent-soft)"
              style={{ color: "var(--text-secondary)" }}
              onClick={navigateToSettings}
              type="button"
            >
              <UserCircle size={16} />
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
              <LogOut size={16} />
              {isLoggingOut ? "Signing out..." : "Sign out"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
