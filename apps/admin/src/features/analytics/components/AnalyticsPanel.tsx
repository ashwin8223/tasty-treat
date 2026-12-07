import type { ReactNode } from "react";

interface AnalyticsPanelProps {
  title: string;
  description: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function AnalyticsPanel({
  title,
  description,
  action,
  children,
  className = "",
}: AnalyticsPanelProps) {
  return (
    <section
      className={`min-w-0 rounded-xl border p-4 shadow-(--shadow) sm:p-5 ${className}`}
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2
            className="m-0 text-sm font-bold"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            {title}
          </h2>

          <p
            className="mb-0 mt-1 text-[11px]"
            style={{ color: "var(--text-muted)" }}
          >
            {description}
          </p>
        </div>

        {action}
      </div>

      {children}
    </section>
  );
}
