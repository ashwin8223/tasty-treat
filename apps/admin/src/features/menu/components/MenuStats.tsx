type MenuStatsProps = {
  totalCount: number;
  availableCount: number;
};

export function MenuStats({ totalCount, availableCount }: MenuStatsProps) {
  const stats = [
    { label: "Total items", value: totalCount },
    { label: "Available", value: availableCount },
    { label: "Unavailable", value: totalCount - availableCount },
  ];

  return (
    <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {stats.map(({ label, value }) => (
        <div
          key={label}
          className="rounded-xl border p-4 shadow-(--shadow)"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <p
            className="m-0 text-[11px] font-semibold"
            style={{ color: "var(--text-secondary)" }}
          >
            {label}
          </p>
          <p className="mb-0 mt-2 text-2xl font-extrabold">{value}</p>
        </div>
      ))}
    </div>
  );
}
