type EmptyRowProps = {
  colSpan: number;
  message: string;
};

export function EmptyRow({ colSpan, message }: EmptyRowProps) {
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
