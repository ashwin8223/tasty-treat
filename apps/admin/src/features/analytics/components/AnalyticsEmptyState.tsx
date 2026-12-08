import { BarChart3 } from "lucide-react";

type AnalyticsEmptyStateProps = {
  message?: string;
};

export function AnalyticsEmptyState({
  message = "No data available for this period.",
}: AnalyticsEmptyStateProps) {
  return (
    <div
      className="flex h-full min-h-40 flex-col items-center justify-center gap-2 text-center"
      style={{ color: "var(--text-muted)" }}
    >
      <BarChart3 size={24} strokeWidth={1.5} aria-hidden="true" />

      <p className="m-0 text-xs">{message}</p>
    </div>
  );
}
