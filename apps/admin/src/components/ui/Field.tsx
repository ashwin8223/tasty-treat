import { useId } from "react";

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: React.HTMLInputTypeAttribute;
};

export function Field({ label, value, onChange, type = "text" }: FieldProps) {
  const id = useId();

  return (
    <label htmlFor={id} className="block">
      <span
        className="mb-1.5 block text-[11px] font-semibold"
        style={{ color: "var(--text-secondary)" }}
      >
        {label}
      </span>

      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 w-full rounded-lg border px-3 text-xs outline-none focus:border-(--accent)"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
          color: "var(--text-primary)",
        }}
      />
    </label>
  );
}
