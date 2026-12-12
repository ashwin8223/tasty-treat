"use client";

import { Play } from "lucide-react";

type DemoLoginButtonProps = {
  isPending: boolean;
  onClick: () => void;
};

export function DemoLoginButton({ isPending, onClick }: DemoLoginButtonProps) {
  return (
    <>
      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1" style={{ background: "var(--border)" }} />

        <span
          className="text-[9px] font-semibold tracking-wider"
          style={{ color: "var(--text-muted)" }}
        >
          OR
        </span>

        <div className="h-px flex-1" style={{ background: "var(--border)" }} />
      </div>

      <button
        type="button"
        onClick={onClick}
        disabled={isPending}
        className="flex h-10.75 w-full items-center justify-center gap-2 rounded-lg border text-xs font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60"
        style={{
          background: "var(--accent-soft)",
          borderColor: "var(--border)",
          color: "var(--accent)",
        }}
      >
        <Play size={15} />
        {isPending ? "Connecting..." : "Continue as Demo"}
      </button>
    </>
  );
}
