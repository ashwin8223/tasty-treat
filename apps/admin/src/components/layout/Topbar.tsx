"use client";

import { Menu } from "lucide-react";

import { TopbarNotifications } from "./topbar/components/TopbarNotifications";
import { TopbarProfile } from "./topbar/components/TopbarProfile";
import { TopbarSearch } from "./topbar/components/TopbarSearch";
import { TopbarThemeToggle } from "./topbar/components/TopbarThemeToggle";

type TopbarProps = {
  onMenuClick: () => void;
  title: string;
  subtitle: string;
};

export function Topbar({ onMenuClick, title, subtitle }: TopbarProps) {
  return (
    <header
      className="sticky top-0 z-20 flex h-18 items-center justify-between gap-3 border-b px-3.5 sm:h-21 sm:gap-5 sm:px-5 lg:px-8.5"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          type="button"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border lg:hidden"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu size={20} aria-hidden="true" />
        </button>

        <div className="min-w-0">
          <h1
            className="m-0 truncate text-base font-bold tracking-tight sm:text-[19px]"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            {title}
          </h1>

          <p
            className="mt-1 hidden text-xs sm:block"
            style={{ color: "var(--text-muted)" }}
          >
            {subtitle}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <TopbarSearch />
        <TopbarThemeToggle />
        <TopbarNotifications />
        <TopbarProfile />
      </div>
    </header>
  );
}
