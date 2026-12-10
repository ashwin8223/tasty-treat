import type { ReactNode } from "react";

type PanelProps = {
  title: string;
  description?: string;
  children: ReactNode;
  toolbar?: ReactNode;
};

export function Panel({ title, description, children, toolbar }: PanelProps) {
  return (
    <section
      className="overflow-hidden rounded-xl border shadow-(--shadow)"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div
        className="flex flex-col justify-between gap-3 border-b p-4 sm:flex-row sm:items-center sm:p-5"
        style={{ borderColor: "var(--border)" }}
      >
        <div>
          <h3 className="m-0 text-sm font-bold">{title}</h3>

          {description && (
            <p
              className="mb-0 mt-1 text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              {description}
            </p>
          )}
        </div>

        {toolbar}
      </div>

      {children}
    </section>
  );
}
