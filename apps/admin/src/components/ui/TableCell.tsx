import type { ReactNode } from "react";

type TableCellProps = {
  children: ReactNode;
  strong?: boolean;
};

export function TableCell({ children, strong = false }: TableCellProps) {
  return (
    <td
      className={`border-b px-4 py-3.5 sm:px-5 ${strong ? "font-bold" : ""}`}
      style={{ borderColor: "var(--border-subtle)" }}
    >
      {children}
    </td>
  );
}
