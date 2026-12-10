import { Search } from "lucide-react";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
};

export function SearchInput({
  value,
  onChange,
  placeholder,
}: SearchInputProps) {
  return (
    <label
      className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-lg border px-3 sm:max-w-80"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
        color: "var(--text-muted)",
      }}
    >
      <Search size={16} aria-hidden="true" />

      <input
        type="search"
        aria-label={placeholder}
        className="w-full bg-transparent text-xs outline-none"
        style={{ color: "var(--text-primary)" }}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
