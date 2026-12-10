import { CalendarCheck, ShoppingBag } from "lucide-react";

import type { Notification } from "./useTopbarNotifications";

type NotificationItemProps = {
  notification: Notification;
  onOpen: (notification: Notification) => void;
};

function formatNotificationTime(date: string): string {
  const timestamp = new Date(date);

  if (Number.isNaN(timestamp.getTime())) return "";

  return timestamp.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function NotificationItem({
  notification,
  onOpen,
}: NotificationItemProps) {
  const Icon = notification.type === "order" ? ShoppingBag : CalendarCheck;

  return (
    <button
      type="button"
      className="flex w-full items-start gap-3 border-b px-4 py-3 text-left transition-colors hover:bg-(--accent-soft)"
      style={{
        borderColor: "var(--border)",
        background: notification.isRead ? "transparent" : "var(--accent-soft)",
      }}
      onClick={() => onOpen(notification)}
    >
      <span
        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg"
        style={{
          background: "var(--surface)",
          color: "var(--accent)",
        }}
        aria-hidden="true"
      >
        <Icon size={17} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-2">
          <strong className="text-xs font-semibold">
            {notification.title}
          </strong>

          {!notification.isRead && (
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-(--accent)"
              aria-label="Unread"
            />
          )}
        </span>

        <span
          className="mt-1 block text-[11px]"
          style={{ color: "var(--text-secondary)" }}
        >
          {notification.description}
        </span>

        <span
          className="mt-1 block text-[10px]"
          style={{ color: "var(--text-muted)" }}
        >
          {formatNotificationTime(notification.createdAt)}
        </span>
      </span>
    </button>
  );
}
