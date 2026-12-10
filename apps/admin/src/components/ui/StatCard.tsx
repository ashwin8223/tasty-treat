import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";

type StatCardProps = {
  label: string;
  value: string;
  change: string;
  positive?: boolean;
  icon: LucideIcon;
  note?: string;
};

export function StatCard({
  label,
  value,
  change,
  positive = true,
  icon: Icon,
  note = "vs. last week",
}: StatCardProps) {
  const trendColor = positive ? "var(--green)" : "var(--red)";
  const TrendIcon = positive ? ArrowUpRight : ArrowDownRight;

  return (
    <article
      className="rounded-xl border p-4.5 shadow-(--shadow)"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="flex items-center justify-between">
        <span
          className="text-xs font-semibold"
          style={{ color: "var(--text-secondary)" }}
        >
          {label}
        </span>

        <span
          className="grid h-8.5 w-8.5 place-items-center rounded-[9px]"
          style={{
            background: "var(--accent-soft)",
            color: "var(--accent)",
          }}
        >
          <Icon size={19} />
        </span>
      </div>

      <div
        className="my-3 text-[23px] font-extrabold tracking-tight"
        style={{ fontFamily: "Manrope, sans-serif" }}
      >
        {value}
      </div>

      <div className="flex items-center gap-2">
        <span
          className="inline-flex items-center gap-0.5 text-[11px] font-bold"
          style={{ color: trendColor }}
        >
          <TrendIcon size={15} />
          {change}
        </span>

        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
          {note}
        </span>
      </div>
    </article>
  );
}
