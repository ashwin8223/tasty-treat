"use client";

import { useRouter } from "next/navigation";

import { TopbarNotificationDropdown } from "./TopbarNotificationDropdown";
import { TopbarNotificationToasts } from "./TopbarNotificationToasts";
import { useTopbarNotifications } from "../hooks/useTopbarNotifications";
import type { Notification } from "../types";

export function TopbarNotifications() {
  const router = useRouter();

  const {
    notifications,
    toasts,
    unreadCount,
    dismissToast,
    markAsRead,
    markAllAsRead,
  } = useTopbarNotifications();

  function openNotification(notification: Notification) {
    markAsRead(notification.id);
    dismissToast(notification.id);
    router.push(notification.path);
  }

  return (
    <>
      <TopbarNotificationDropdown
        notifications={notifications}
        unreadCount={unreadCount}
        onOpen={openNotification}
        onMarkAllAsRead={markAllAsRead}
      />

      <TopbarNotificationToasts
        toasts={toasts}
        onDismiss={dismissToast}
        onOpen={openNotification}
      />
    </>
  );
}
