import type { ReactNode } from "react";

type PrimaryButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
};

export function PrimaryButton({
  children,
  onClick,
  disabled = false,
}: PrimaryButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-3.5 text-xs font-bold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
      style={{ background: "var(--accent)" }}
    >
      {children}
    </button>
  );
}
