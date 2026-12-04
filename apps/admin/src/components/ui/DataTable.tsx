import type { ReactNode } from "react";

export function DataTable({
  headings,
  children,
}: {
  headings: string[];
  children: ReactNode;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-[11px]">
        <thead>
          <tr>
            {headings.map((heading) => (
              <th
                key={heading}
                className="border-b px-4 py-3 text-[9px] font-bold uppercase tracking-wider sm:px-5"
                style={{
                  color: "var(--text-muted)",
                  borderColor: "var(--border)",
                }}
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
