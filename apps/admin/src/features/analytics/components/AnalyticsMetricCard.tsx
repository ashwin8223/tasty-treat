import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";

type AnalyticsMetricCardProps = {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: LucideIcon;
  note: string;
};

export function AnalyticsMetricCard({
  label,
  value,
  change,
  positive,
  icon: Icon,
  note,
}: AnalyticsMetricCardProps) {
  return (
    <article
      className="min-w-0 rounded-xl border p-4 shadow-(--shadow) sm:p-4.5"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className="text-xs font-semibold"
          style={{ color: "var(--text-secondary)" }}
        >
          {label}
        </span>

        <span
          className="grid h-8.5 w-8.5 flex-none place-items-center rounded-[9px]"
          style={{
            background: "var(--accent-soft)",
            color: "var(--accent)",
          }}
        >
          <Icon size={19} aria-hidden="true" />
        </span>
      </div>

      <div
        className="my-3 wrap-break-word text-[23px] font-extrabold tracking-tight"
        style={{ fontFamily: "Manrope, sans-serif" }}
      >
        {value}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span
          className="inline-flex items-center gap-0.5 text-[11px] font-bold"
          style={{ color: positive ? "var(--green)" : "var(--red)" }}
          aria-label={`${positive ? "Positive" : "Negative"} change: ${change}`}
        >
          {positive ? (
            <ArrowUpRight size={15} aria-hidden="true" />
          ) : (
            <ArrowDownRight size={15} aria-hidden="true" />
          )}
          {change}
        </span>

        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
          {note}
        </span>
      </div>
    </article>
  );
}
