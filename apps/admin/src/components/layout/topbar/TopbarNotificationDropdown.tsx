"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Bell } from "lucide-react";

import type { Notification } from "./useTopbarNotifications";
import { NotificationList } from "./NotificationList";

type TopbarNotificationDropdownProps = {
  notifications: Notification[];
  unreadCount: number;
  onOpen: (notification: Notification) => void;
  onMarkAllAsRead: () => void;
};

export function TopbarNotificationDropdown({
  notifications,
  unreadCount,
  onOpen,
  onMarkAllAsRead,
}: TopbarNotificationDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const headingId = useId();

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;

      event.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function handleNotificationClick(notification: Notification) {
    onOpen(notification);
    setIsOpen(false);
  }

  return (
    <div className="relative block" ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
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
        aria-controls={panelId}
      >
        <Bell size={18} aria-hidden="true" />

        {unreadCount > 0 && (
          <span
            className="absolute -right-1 -top-1 grid min-h-4 min-w-4 place-items-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white"
            aria-hidden="true"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={headingId}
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
              <h3 id={headingId} className="m-0 text-sm font-bold">
                Notifications
              </h3>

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
                type="button"
                className="text-[10px] font-semibold"
                style={{ color: "var(--accent)" }}
                onClick={onMarkAllAsRead}
              >
                Mark all as read
              </button>
            )}
          </div>

          <NotificationList
            notifications={notifications}
            onOpen={handleNotificationClick}
          />
        </div>
      )}
    </div>
  );
}
