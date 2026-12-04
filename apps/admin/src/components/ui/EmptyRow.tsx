export function EmptyRow({
  colSpan,
  message,
}: {
  colSpan: number;
  message: string;
}) {
  return (
    <tr>
      <td
        colSpan={colSpan}
        className="px-5 py-12 text-center text-xs"
        style={{ color: "var(--text-muted)" }}
      >
        {message}
      </td>
    </tr>
  );
}
