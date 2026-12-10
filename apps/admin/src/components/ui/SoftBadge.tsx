import type { ReactNode } from "react";

export type SoftBadgeTone = "neutral" | "green" | "orange" | "blue";

type SoftBadgeProps = {
  children: ReactNode;
  tone?: SoftBadgeTone;
};

const toneStyles: Record<
  SoftBadgeTone,
  {
    background: string;
    color: string;
  }
> = {
  neutral: {
    background: "var(--surface-soft)",
    color: "var(--text-secondary)",
  },
  green: {
    background: "var(--green-soft)",
    color: "var(--green)",
  },
  orange: {
    background: "var(--accent-soft)",
    color: "var(--accent)",
  },
  blue: {
    background: "#eaf0ff",
    color: "#526bc4",
  },
};

export function SoftBadge({ children, tone = "neutral" }: SoftBadgeProps) {
  return (
    <span
      className="inline-flex rounded-full px-2.5 py-1 text-[9px] font-bold"
      style={toneStyles[tone]}
    >
      {children}
    </span>
  );
}
