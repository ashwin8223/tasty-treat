import type { ReactNode } from "react";

type PageHeadingProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function PageHeading({ title, description, action }: PageHeadingProps) {
  return (
    <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
      <div>
        <h2
          className="m-0 text-xl font-extrabold tracking-tight sm:text-2xl"
          style={{ fontFamily: "Manrope, sans-serif" }}
        >
          {title}
        </h2>

        <p
          className="mb-0 mt-1.5 text-[11px] sm:text-[13px]"
          style={{ color: "var(--text-secondary)" }}
        >
          {description}
        </p>
      </div>

      {action}
    </div>
  );
}
