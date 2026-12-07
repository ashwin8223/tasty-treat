"use client";

import { CalendarCheck, ShoppingBag, X } from "lucide-react";
import type { Notification } from "./useTopbarNotifications";

interface Props {
  toasts: Notification[];
  onDismiss: (id: string) => void;
  onOpen: (notification: Notification) => void;
}

export function TopbarNotificationToasts({ toasts, onDismiss, onOpen }: Props) {
  return (
    <div className="pointer-events-none fixed bottom-4 left-1/2 z-100 flex w-[calc(100vw-2rem)] max-w-sm -translate-x-1/2 flex-col gap-3 sm:bottom-5 sm:left-auto sm:right-5 sm:translate-x-0">
      {toasts.map((toast) => {
        const Icon = toast.type === "order" ? ShoppingBag : CalendarCheck;

        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-3 rounded-xl border p-4 shadow-xl"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text-primary)",
              animation: "toast-enter 200ms ease-out",
            }}
          >
            <span
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg"
              style={{
                background: "var(--accent-soft)",
                color: "var(--accent)",
              }}
            >
              <Icon size={19} />
            </span>

            <button
              className="min-w-0 flex-1 text-left"
              onClick={() => onOpen(toast)}
              type="button"
            >
              <strong className="block text-sm font-semibold">
                {toast.title}
              </strong>

              <span
                className="mt-1 block text-xs"
                style={{ color: "var(--text-secondary)" }}
              >
                {toast.description}
              </span>

              <span
                className="mt-2 block text-[10px]"
                style={{ color: "var(--text-muted)" }}
              >
                View {toast.type === "order" ? "order" : "reservation"}
              </span>
            </button>

            <button
              className="shrink-0 rounded-md p-1"
              style={{ color: "var(--text-muted)" }}
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              type="button"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
