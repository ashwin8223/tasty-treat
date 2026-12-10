import { Mail, MailOpen, MessageSquare } from "lucide-react";

type ContactMessagesSummaryProps = {
  totalCount: number;
  unreadCount: number;
  readCount: number;
};

export function ContactMessagesSummary({
  totalCount,
  unreadCount,
  readCount,
}: ContactMessagesSummaryProps) {
  const summaryCards = [
    {
      label: "Total messages",
      value: totalCount,
      icon: MessageSquare,
    },
    {
      label: "Unread messages",
      value: unreadCount,
      icon: Mail,
    },
    {
      label: "Read messages",
      value: readCount,
      icon: MailOpen,
    },
  ];

  return (
    <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {summaryCards.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="rounded-xl border p-4 shadow-(--shadow)"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-[11px] font-semibold"
              style={{ color: "var(--text-secondary)" }}
            >
              {label}
            </span>
            <Icon size={18} style={{ color: "var(--accent)" }} />
          </div>

          <p className="mb-0 mt-3 text-2xl font-extrabold">{value}</p>
        </div>
      ))}
    </div>
  );
}
