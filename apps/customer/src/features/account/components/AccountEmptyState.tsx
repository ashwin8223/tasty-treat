import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type AccountEmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
};

export default function AccountEmptyState({
  icon: Icon,
  title,
  description,
  action,
}: AccountEmptyStateProps) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-(--border) bg-(--surface) px-6 py-10 text-center">
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-(--surface-2) text-(--accent)">
        <Icon size={25} strokeWidth={1.8} />
      </span>

      <h3 className="text-base font-semibold text-(--foreground)">{title}</h3>

      <p className="mt-2 max-w-md text-sm leading-6 text-(--muted)">
        {description}
      </p>

      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
