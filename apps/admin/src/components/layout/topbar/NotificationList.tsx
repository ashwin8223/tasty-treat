import { Bell } from "lucide-react";

import type { Notification } from "./useTopbarNotifications";
import { NotificationItem } from "./NotificationItem";

type NotificationListProps = {
  notifications: Notification[];
  onOpen: (notification: Notification) => void;
};

export function NotificationList({
  notifications,
  onOpen,
}: NotificationListProps) {
  if (notifications.length === 0) {
    return (
      <div className="flex flex-col items-center px-5 py-9 text-center">
        <span
          className="mb-3 grid h-12 w-12 place-items-center rounded-full"
          style={{
            background: "var(--accent-soft)",
            color: "var(--accent)",
          }}
          aria-hidden="true"
        >
          <Bell size={21} />
        </span>

        <p className="m-0 text-sm font-semibold">You&apos;re all caught up</p>

        <p
          className="mb-0 mt-1 max-w-55 text-xs leading-5"
          style={{ color: "var(--text-muted)" }}
        >
          New orders and reservations will appear here in real time.
        </p>
      </div>
    );
  }

  return (
    <div className="max-h-96 overflow-y-auto">
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onOpen={onOpen}
        />
      ))}
    </div>
  );
}
