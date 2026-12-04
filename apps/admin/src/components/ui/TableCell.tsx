import type { ReactNode } from "react";

export function TableCell({
  children,
  strong = false,
}: {
  children: ReactNode;
  strong?: boolean;
}) {
  return (
    <td
      className={`border-b px-4 py-3.5 sm:px-5 ${strong ? "font-bold" : ""}`}
      style={{ borderColor: "var(--border-subtle)" }}
    >
      {children}
    </td>
  );
}
