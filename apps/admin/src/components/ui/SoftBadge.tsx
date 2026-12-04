import type { ReactNode } from "react";

export function SoftBadge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "green" | "orange" | "blue";
}) {
  const styles = {
    neutral: {
      background: "var(--surface-soft)",
      color: "var(--text-secondary)",
    },
    green: { background: "var(--green-soft)", color: "var(--green)" },
    orange: { background: "var(--accent-soft)", color: "var(--accent)" },
    blue: { background: "#eaf0ff", color: "#526bc4" },
  };

  return (
    <span
      className="inline-flex rounded-full px-2.5 py-1 text-[9px] font-bold"
      style={styles[tone]}
    >
      {children}
    </span>
  );
}
