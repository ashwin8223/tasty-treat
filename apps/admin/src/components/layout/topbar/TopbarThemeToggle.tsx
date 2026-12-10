"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeContext";

export function TopbarThemeToggle() {
  const { resolvedTheme, setPreference } = useTheme();
  const isDark = resolvedTheme === "dark";
  const ThemeIcon = isDark ? Sun : Moon;

  return (
    <button
      className="grid h-9 w-9 place-items-center rounded-lg border"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
        color: "var(--text-secondary)",
      }}
      onClick={() => setPreference(isDark ? "light" : "dark")}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      type="button"
    >
      <ThemeIcon size={18} />
    </button>
  );
}
