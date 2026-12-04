import type { ReactNode } from "react";

export function PrimaryButton({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-3.5 text-xs font-bold text-white"
      style={{ background: "var(--accent)" }}
    >
      {children}
    </button>
  );
}
