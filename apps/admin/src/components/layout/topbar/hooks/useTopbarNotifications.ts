"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { createClient } from "@/data/supabase-client";

import type { Notification, OrderRow, ReservationRow } from "../types";

const MAX_NOTIFICATIONS = 20;
const MAX_TOASTS = 3;
const MAX_TRACKED_IDS = 1000;
const TOAST_DURATION = 5000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isOrderRow(value: unknown): value is OrderRow {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === "number" &&
    (typeof value.orderNumber === "string" || value.orderNumber === null) &&
    (typeof value.totalAmount === "number" || value.totalAmount === null) &&
    typeof value.created_at === "string"
  );
}

function isReservationRow(value: unknown): value is ReservationRow {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === "number" &&
    (typeof value.reservationNumber === "string" ||
      value.reservationNumber === null) &&
    (typeof value.guestCount === "number" || value.guestCount === null) &&
    typeof value.created_at === "string"
  );
}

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

    if (timer) {
      clearTimeout(timer);
      toastTimers.current.delete(id);
    }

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
      current.map((notification) => ({
        ...notification,
        isRead: true,
      })),
    );
  }, []);

  useEffect(() => {
    const supabase = createClient();
    const timers = toastTimers.current;
    const trackedIds = notificationIds.current;

    let isActive = true;
    let channel: ReturnType<typeof supabase.channel> | null = null;

    function addNotification(notification: Notification) {
      if (trackedIds.has(notification.id)) return;

      trackedIds.add(notification.id);

      if (trackedIds.size > MAX_TRACKED_IDS) {
        const oldestId = trackedIds.values().next().value;

        if (oldestId) trackedIds.delete(oldestId);
      }

      setNotifications((current) =>
        [notification, ...current].slice(0, MAX_NOTIFICATIONS),
      );

      setToasts((current) => [notification, ...current].slice(0, MAX_TOASTS));

      const timer = setTimeout(() => {
        dismissToast(notification.id);
      }, TOAST_DURATION);

      timers.set(notification.id, timer);
    }

    async function initializeNotifications() {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (!isActive) return;

      if (error || !session) {
        console.error(
          "[Admin Notifications] Unable to initialize Realtime:",
          error ?? "No authenticated session found.",
        );

        return;
      }

      supabase.realtime.setAuth(session.access_token);

      channel = supabase.channel(
        `admin-topbar-notifications-${crypto.randomUUID()}`,
      );

      channel
        .on(
          "postgres_changes",
          {
            event: "INSERT",
            schema: "public",
            table: "orders",
          },
          (payload) => {
            if (!isOrderRow(payload.new)) return;

            const order = payload.new;

            addNotification({
              id: `order-${order.id}`,
              type: "order",
              title: "New order received",
              description: `${order.orderNumber || `#${order.id}`}${order.totalAmount !== null ? ` · $${order.totalAmount.toFixed(2)}` : ""}`,
              createdAt: order.created_at,
              path: "/orders",
              isRead: false,
            });
          },
        )
        .on(
          "postgres_changes",
          {
            event: "INSERT",
            schema: "public",
            table: "reservations",
          },
          (payload) => {
            if (!isReservationRow(payload.new)) return;

            const reservation = payload.new;

            addNotification({
              id: `reservation-${reservation.id}`,
              type: "reservation",
              title: "New reservation received",
              description: `${reservation.reservationNumber || `#${reservation.id}`} · ${reservation.guestCount !== null ? `${reservation.guestCount} guests` : "New reservation"}`,
              createdAt: reservation.created_at,
              path: "/reservations",
              isRead: false,
            });
          },
        )
        .subscribe((status, subscriptionError) => {
          if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
            console.error(
              "[Admin Notifications] Realtime subscription failed:",
              subscriptionError,
            );
          }
        });
    }

    void initializeNotifications();

    return () => {
      isActive = false;

      if (channel) {
        void supabase.removeChannel(channel);
      }

      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
      trackedIds.clear();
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
