"use client";

import { Bell, Menu, Moon, Search, Sun, Monitor } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

interface TopbarProps {
  onMenuClick: () => void;
  title: string;
  subtitle: string;
}

export function Topbar({ onMenuClick, title, subtitle }: TopbarProps) {
  const { preference, setPreference, resolvedTheme } = useTheme();
  const cycleTheme = () =>
    setPreference(
      preference === "system"
        ? resolvedTheme === "dark"
          ? "light"
          : "dark"
        : preference === "light"
          ? "dark"
          : "system",
    );
  const ThemeIcon =
    preference === "system" ? Monitor : resolvedTheme === "dark" ? Moon : Sun;
  return (
    <header
      className="sticky top-0 z-20 flex h-[72px] items-center justify-between gap-3 border-b px-3.5 sm:h-[84px] sm:gap-5 sm:px-5 lg:px-[34px]"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <button
        className="grid h-[35px] w-[35px] place-items-center rounded-[9px] border lg:hidden"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
          color: "var(--text-secondary)",
        }}
        onClick={onMenuClick}
        aria-label="Open navigation"
      >
        <Menu size={20} />
      </button>
      <div className="min-w-0 flex-1">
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
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          className="flex h-9 w-9 items-center justify-center gap-2 rounded-lg border px-2.5 sm:w-[190px] sm:justify-start"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-muted)",
          }}
          aria-label="Search"
        >
          <Search size={17} />
          <span className="hidden flex-1 text-left text-xs sm:inline">
            Search
          </span>
          <kbd
            className="hidden rounded border px-1 py-0.5 text-[10px] sm:inline"
            style={{ borderColor: "var(--border)" }}
          >
            ⌘ K
          </kbd>
        </button>
        <button
          className="grid h-[35px] w-[35px] place-items-center rounded-[9px] border"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
          onClick={cycleTheme}
          title={`Theme: ${preference}`}
          aria-label="Change theme"
        >
          <ThemeIcon size={18} />
        </button>
        <button
          className="relative hidden h-[35px] w-[35px] place-items-center rounded-[9px] border sm:grid"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
          aria-label="Notifications"
        >
          <Bell size={18} />
          <i
            className="absolute right-1.5 top-1.5 h-[7px] w-[7px] rounded-full border"
            style={{
              background: "var(--accent)",
              borderColor: "var(--surface)",
            }}
          />
        </button>
        <div className="flex items-center gap-2 pl-1.5">
          <div
            className="grid h-[34px] w-[34px] place-items-center rounded-full font-extrabold"
            style={{ background: "#e9eafa", color: "#5e68b4" }}
          >
            OW
          </div>
          <div className="hidden sm:block">
            <strong className="text-xs">Owner</strong>
            <span
              className="mt-1 block text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              Administrator
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
