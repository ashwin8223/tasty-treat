"use client";

import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/components/providers/ThemeContext";

export function LoginThemeToggle() {
  const { resolvedTheme, setPreference } = useTheme();

  const isDark = resolvedTheme === "dark";

  const ThemeIcon = isDark ? Sun : Moon;

  function toggleTheme() {
    setPreference(isDark ? "light" : "dark");
  }

  return (
    <button
      className="absolute right-6 top-6 grid h-8.75 w-8.75 place-items-center rounded-[9px] border"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
        color: "var(--text-secondary)",
      }}
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      type="button"
    >
      <ThemeIcon size={18} />
    </button>
  );
}
