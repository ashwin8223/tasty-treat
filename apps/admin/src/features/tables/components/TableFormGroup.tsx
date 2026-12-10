import type { ReactNode } from "react";

type TableFormGroupProps = {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
};

export function TableFormGroup({
  id,
  label,
  error,
  children,
}: TableFormGroupProps) {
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
