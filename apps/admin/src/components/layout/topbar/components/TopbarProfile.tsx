"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";

import { useClickOutside } from "@/hooks/useClickOutside";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";

import { TopbarProfileDropdown } from "./TopbarProfileDropdown";

export function TopbarProfile() {
  const router = useRouter();
  const profileRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const { data: user, isLoading: isUserLoading } = useCurrentUser();

  const profileRefs = useMemo(() => [profileRef], []);

  const closeProfile = useCallback(() => {
    setProfileOpen(false);
  }, []);

  const handleEscape = useCallback(() => {
    closeProfile();
    triggerRef.current?.focus();
  }, [closeProfile]);

  useClickOutside(profileRefs, closeProfile, profileOpen);
  useEscapeKey(handleEscape, profileOpen);

  const metadata = user?.user_metadata;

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

  const navigateToSettings = useCallback(() => {
    closeProfile();
    router.push("/settings");
  }, [closeProfile, router]);

  return (
    <div className="relative" ref={profileRef}>
      <button
        ref={triggerRef}
        className="flex items-center gap-2 rounded-lg border-0 bg-transparent py-1 pl-1.5 text-left"
        onClick={() => setProfileOpen((open) => !open)}
        aria-label="Open user profile menu"
        aria-expanded={profileOpen}
        aria-haspopup="true"
        type="button"
      >
        <span
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-extrabold"
          style={{
            background: "var(--accent-soft)",
            color: "var(--accent)",
          }}
          aria-hidden="true"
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
          aria-hidden="true"
        />
      </button>

      {profileOpen && (
        <TopbarProfileDropdown
          displayName={displayName}
          email={email}
          initials={initials || "A"}
          isUserLoading={isUserLoading}
          onNavigateToSettings={navigateToSettings}
        />
      )}
    </div>
  );
}
