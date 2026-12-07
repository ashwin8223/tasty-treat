import type { ReactNode } from "react";

interface MenuFormFieldProps {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}

export function MenuFormField({
  id,
  label,
  error,
  children,
}: MenuFormFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-[11px] font-semibold"
        style={{ color: "var(--text-secondary)" }}
      >
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-[10px]" style={{ color: "var(--accent)" }}>
          {error}
        </p>
      )}
    </div>
  );
}
