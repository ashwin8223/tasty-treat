"use client";

import type { Notification } from "./useTopbarNotifications";
import { NotificationToastItem } from "./NotificationToastItem";

type TopbarNotificationToastsProps = {
  toasts: Notification[];
  onDismiss: (id: string) => void;
  onOpen: (notification: Notification) => void;
};

export function TopbarNotificationToasts({
  toasts,
  onDismiss,
  onOpen,
}: TopbarNotificationToastsProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed bottom-4 left-1/2 z-100 flex w-[calc(100vw-2rem)] max-w-sm -translate-x-1/2 flex-col gap-3 sm:bottom-5 sm:left-auto sm:right-5 sm:translate-x-0">
      {toasts.map((toast) => (
        <NotificationToastItem
          key={toast.id}
          toast={toast}
          onDismiss={onDismiss}
          onOpen={onOpen}
        />
      ))}
    </div>
  );
}
