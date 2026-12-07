"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createClient } from "../../../data/supabase-client";

export type NotificationType = "order" | "reservation";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  createdAt: string;
  path: string;
  isRead: boolean;
}

interface OrderRow {
  id: number;
  orderNumber?: string | null;
  totalAmount?: number | null;
  created_at?: string;
}

interface ReservationRow {
  id: number;
  reservationNumber?: string | null;
  guestCount?: number | null;
  created_at?: string;
}

const MAX_NOTIFICATIONS = 20;
const MAX_TOASTS = 3;
const TOAST_DURATION = 5000;

export function useTopbarNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [toasts, setToasts] = useState<Notification[]>([]);

  const toastTimers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const notificationIds = useRef(new Set<string>());

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead,
  ).length;

  const dismissToast = useCallback((id: string) => {
    const timer = toastTimers.current.get(id);

    if (timer) clearTimeout(timer);

    toastTimers.current.delete(id);
    setToasts((current) =>
      current.filter((notification) => notification.id !== id),
    );
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification,
      ),
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((current) =>
      current.map((notification) => ({ ...notification, isRead: true })),
    );
  }, []);

  useEffect(() => {
    const supabase = createClient();
    const timers = toastTimers.current;

    const channel = supabase.channel(
      `admin-topbar-notifications-${crypto.randomUUID()}`,
    );

    function addNotification(notification: Notification) {
      if (notificationIds.current.has(notification.id)) return;

      notificationIds.current.add(notification.id);

      setNotifications((current) =>
        [notification, ...current].slice(0, MAX_NOTIFICATIONS),
      );

      setToasts((current) => [notification, ...current].slice(0, MAX_TOASTS));

      timers.set(
        notification.id,
        setTimeout(() => dismissToast(notification.id), TOAST_DURATION),
      );
    }

    channel
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "orders" },
        (payload) => {
          const order = payload.new as OrderRow;

          addNotification({
            id: `order-${order.id}`,
            type: "order",
            title: "New order received",
            description: `${order.orderNumber || `#${order.id}`}${order.totalAmount != null ? ` · $${order.totalAmount.toFixed(2)}` : ""}`,
            createdAt: order.created_at || new Date().toISOString(),
            path: "/orders",
            isRead: false,
          });
        },
      )
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "reservations" },
        (payload) => {
          const reservation = payload.new as ReservationRow;

          addNotification({
            id: `reservation-${reservation.id}`,
            type: "reservation",
            title: "New reservation received",
            description: `${reservation.reservationNumber || `#${reservation.id}`} · ${reservation.guestCount != null ? `${reservation.guestCount} guests` : "New reservation"}`,
            createdAt: reservation.created_at || new Date().toISOString(),
            path: "/reservations",
            isRead: false,
          });
        },
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);

      timers.forEach(clearTimeout);
      timers.clear();
    };
  }, [dismissToast]);

  return {
    notifications,
    toasts,
    unreadCount,
    dismissToast,
    markAsRead,
    markAllAsRead,
  };
}
