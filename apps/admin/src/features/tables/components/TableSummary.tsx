import {
  Armchair,
  CheckCircle2,
  CircleX,
  Users,
  type LucideIcon,
} from "lucide-react";

type TableSummaryProps = {
  totalTables: number;
  availableCount: number;
  unavailableCount: number;
  totalSeats: number;
};

type TableSummaryItem = {
  label: string;
  value: number;
  icon: LucideIcon;
};

export function TableSummary({
  totalTables,
  availableCount,
  unavailableCount,
  totalSeats,
}: TableSummaryProps) {
  const summaries: TableSummaryItem[] = [
    {
      label: "Total tables",
      value: totalTables,
      icon: Armchair,
    },
    {
      label: "Available",
      value: availableCount,
      icon: CheckCircle2,
    },
    {
      label: "Unavailable",
      value: unavailableCount,
      icon: CircleX,
    },
    {
      label: "Total seats",
      value: totalSeats,
      icon: Users,
    },
  ];

  return (
    <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {summaries.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="rounded-xl border p-4 shadow-(--shadow)"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-[11px] font-semibold"
              style={{ color: "var(--text-secondary)" }}
            >
              {label}
            </span>

            <Icon
              size={18}
              style={{ color: "var(--accent)" }}
              aria-hidden="true"
            />
          </div>

          <p className="mb-0 mt-3 text-2xl font-extrabold tabular-nums">
            {value}
          </p>
        </div>
      ))}
    </div>
  );
}
