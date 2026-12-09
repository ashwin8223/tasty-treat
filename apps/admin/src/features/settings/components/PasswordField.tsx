"use client";

import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import type { UseFormRegisterReturn } from "react-hook-form";

type PasswordFieldProps = {
  id: string;
  label: string;
  placeholder: string;
  registration: UseFormRegisterReturn;
  visible: boolean;
  onToggleVisibility: () => void;
  error?: string;
  autoComplete: string;
  disabled: boolean;
};

export function PasswordField({
  id,
  label,
  placeholder,
  registration,
  visible,
  onToggleVisibility,
  error,
  autoComplete,
  disabled,
}: PasswordFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-[11px] font-semibold"
        style={{ color: "var(--text-secondary)" }}
      >
        {label}
      </label>

      <div
        className="flex h-11 items-center gap-2 rounded-lg border px-3"
        style={{
          background: "var(--surface)",
          borderColor: error ? "var(--accent)" : "var(--border)",
        }}
      >
        <LockKeyhole size={16} style={{ color: "var(--text-muted)" }} />

        <input
          {...registration}
          id={id}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className="w-full border-0 bg-transparent text-xs outline-none"
          style={{ color: "var(--text-primary)" }}
        />

        <button
          type="button"
          onClick={onToggleVisibility}
          disabled={disabled}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="border-0 bg-transparent p-1"
          style={{ color: "var(--text-muted)" }}
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>

      {error && (
        <p
          id={errorId}
          className="mt-1 text-[10px]"
          style={{ color: "var(--accent)" }}
        >
          {error}
        </p>
      )}
    </div>
  );
}
