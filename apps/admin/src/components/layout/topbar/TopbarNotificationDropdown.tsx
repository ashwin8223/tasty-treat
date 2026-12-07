"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, CalendarCheck, ShoppingBag } from "lucide-react";
import type { Notification } from "./useTopbarNotifications";

interface Props {
  notifications: Notification[];
  unreadCount: number;
  onOpen: (notification: Notification) => void;
  onMarkAllAsRead: () => void;
}

export function TopbarNotificationDropdown({
  notifications,
  unreadCount,
  onOpen,
  onMarkAllAsRead,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    return () =>
      document.removeEventListener("pointerdown", handleOutsideClick);
  }, []);

  function formatTime(date: string) {
    const timestamp = new Date(date);

    return Number.isNaN(timestamp.getTime())
      ? ""
      : timestamp.toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        });
  }

  return (
    <div className="relative block" ref={containerRef}>
      <button
        className="relative grid h-9 w-9 place-items-center rounded-lg border"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
          color: isOpen ? "var(--accent)" : "var(--text-secondary)",
        }}
        onClick={() => setIsOpen((open) => !open)}
        aria-label={
          unreadCount > 0
            ? `Notifications, ${unreadCount} unread`
            : "Notifications"
        }
        aria-expanded={isOpen}
        type="button"
      >
        <Bell size={18} />

        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 grid min-h-4 min-w-4 place-items-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          className="absolute right-0 top-12 z-40 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border shadow-(--shadow)"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <div
            className="flex items-center justify-between border-b px-4 py-3"
            style={{ borderColor: "var(--border)" }}
          >
            <div>
              <h3 className="m-0 text-sm font-bold">Notifications</h3>
              <p
                className="mb-0 mt-1 text-[10px]"
                style={{ color: "var(--text-muted)" }}
              >
                {unreadCount > 0
                  ? `${unreadCount} unread`
                  : "You're all caught up"}
              </p>
            </div>

            {unreadCount > 0 && (
              <button
                className="text-[10px] font-semibold"
                style={{ color: "var(--accent)" }}
                onClick={onMarkAllAsRead}
                type="button"
              >
                Mark all as read
              </button>
            )}
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map((notification) => {
                const Icon =
                  notification.type === "order" ? ShoppingBag : CalendarCheck;

                return (
                  <button
                    key={notification.id}
                    className="flex w-full items-start gap-3 border-b px-4 py-3 text-left transition-colors hover:bg-(--accent-soft)"
                    style={{
                      borderColor: "var(--border)",
                      background: notification.isRead
                        ? "transparent"
                        : "var(--accent-soft)",
                    }}
                    onClick={() => {
                      onOpen(notification);
                      setIsOpen(false);
                    }}
                    type="button"
                  >
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-lg"
                      style={{
                        background: "var(--surface)",
                        color: "var(--accent)",
                      }}
                    >
                      <Icon size={17} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <strong className="text-xs font-semibold">
                          {notification.title}
                        </strong>

                        {!notification.isRead && (
                          <span className="h-2 w-2 shrink-0 rounded-full bg-(--accent)" />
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
                        {formatTime(notification.createdAt)}
                      </span>
                    </span>
                  </button>
                );
              })
            ) : (
              <div className="flex flex-col items-center px-5 py-9 text-center">
                <span
                  className="mb-3 grid h-12 w-12 place-items-center rounded-full"
                  style={{
                    background: "var(--accent-soft)",
                    color: "var(--accent)",
                  }}
                >
                  <Bell size={21} />
                </span>

                <p className="m-0 text-sm font-semibold">
                  You&apos;re all caught up
                </p>

                <p
                  className="mb-0 mt-1 max-w-55 text-xs leading-5"
                  style={{ color: "var(--text-muted)" }}
                >
                  New orders and reservations will appear here in real time.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
