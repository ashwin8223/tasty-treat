"use client";

import { useEffect } from "react";
import {
  X,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  ShoppingBag,
  Utensils,
  Star,
} from "lucide-react";
import type { Customer, CustomerOrder, CustomerReservation } from "../types";
import { formatCurrency } from "@/lib/utils/formatCurrency";

interface CustomerDetailsPanelProps {
  customer: Customer;
  onClose: () => void;
}

function formatDate(value: string | null) {
  if (!value) return "—";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      });
}

function formatTime(value: string | null) {
  if (!value) return "—";

  const [hours, minutes] = value.split(":");
  const date = new Date();

  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function StatusBadge({ status }: { status: string | null }) {
  const value = status || "Unknown";

  return (
    <span
      className="inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize"
      style={{
        background: "var(--surface-hover)",
        color: "var(--text-secondary)",
      }}
    >
      {value.replaceAll("-", " ")}
    </span>
  );
}

function OrderHistory({ orders }: { orders: CustomerOrder[] }) {
  if (!orders.length) {
    return (
      <p
        className="py-5 text-center text-sm"
        style={{ color: "var(--text-muted)" }}
      >
        No orders found for this customer.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {orders.map((order) => (
        <div
          key={order.id}
          className="rounded-xl border p-3"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-sm font-bold">
                {order.orderNumber || `Order #${order.id}`}
              </p>
              <p
                className="mt-1 text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                {formatDate(order.createdAt)}
              </p>
            </div>

            <p className="text-sm font-bold">
              {formatCurrency(order.totalAmount ?? 0)}
            </p>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <StatusBadge status={order.status} />

            <span
              className="text-xs"
              style={{ color: "var(--text-secondary)" }}
            >
              Payment: {order.paymentStatus || "Unknown"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function ReservationHistory({
  reservations,
}: {
  reservations: CustomerReservation[];
}) {
  if (!reservations.length) {
    return (
      <p
        className="py-5 text-center text-sm"
        style={{ color: "var(--text-muted)" }}
      >
        No reservations found for this customer.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {reservations.map((reservation) => (
        <div
          key={reservation.id}
          className="rounded-xl border p-3"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-sm font-bold">
                {reservation.reservationNumber ||
                  `Reservation #${reservation.id}`}
              </p>
              <p
                className="mt-1 text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                {formatDate(reservation.reservationDate)}
                {reservation.startTime
                  ? ` · ${formatTime(reservation.startTime)}`
                  : ""}
              </p>
            </div>

            <StatusBadge status={reservation.status} />
          </div>

          <div
            className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            <span>{reservation.guestCount ?? "—"} guests</span>
            <span>
              {reservation.reservationType?.replaceAll("-", " ") || "—"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CustomerDetailsPanel({
  customer,
  onClose,
}: CustomerDetailsPanelProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-100">
      <button
        type="button"
        aria-label="Close customer details"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-black/40"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="customer-panel-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-xl flex-col shadow-2xl"
        style={{
          background: "var(--surface)",
          borderLeft: "1px solid var(--border)",
        }}
      >
        <header
          className="flex items-center justify-between border-b p-5"
          style={{ borderColor: "var(--border)" }}
        >
          <div>
            <p
              className="text-[10px] font-bold uppercase tracking-wider"
              style={{ color: "var(--text-muted)" }}
            >
              Customer profile
            </p>
            <h2 id="customer-panel-title" className="mt-1 text-lg font-bold">
              {customer.fullName}
            </h2>
            <p
              className="mt-1 text-xs"
              style={{ color: "var(--text-secondary)" }}
            >
              CUS-{String(customer.id).padStart(4, "0")}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-2"
            style={{ color: "var(--text-secondary)" }}
          >
            <X size={20} />
          </button>
        </header>

        <div className="flex-1 space-y-6 overflow-y-auto p-5">
          <section>
            <h3 className="mb-3 text-sm font-bold">Contact information</h3>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail size={16} style={{ color: "var(--text-muted)" }} />
                <span>{customer.email || "No email provided"}</span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <Phone size={16} style={{ color: "var(--text-muted)" }} />
                <span>{customer.phone || "No phone provided"}</span>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <MapPin size={16} style={{ color: "var(--text-muted)" }} />
                <span>
                  {[customer.address, customer.city]
                    .filter(Boolean)
                    .join(", ") || "No address provided"}
                </span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <CalendarDays
                  size={16}
                  style={{ color: "var(--text-muted)" }}
                />
                <span>Joined {formatDate(customer.createdAt)}</span>
              </div>
            </div>
          </section>

          <section>
            <h3 className="mb-3 text-sm font-bold">Customer overview</h3>

            <div className="grid grid-cols-2 gap-3">
              <div
                className="rounded-xl border p-3"
                style={{ borderColor: "var(--border)" }}
              >
                <ShoppingBag size={17} style={{ color: "var(--accent)" }} />
                <p className="mt-2 text-xl font-extrabold">
                  {customer.orderCount}
                </p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  Total orders
                </p>
              </div>

              <div
                className="rounded-xl border p-3"
                style={{ borderColor: "var(--border)" }}
              >
                <Utensils size={17} style={{ color: "var(--accent)" }} />
                <p className="mt-2 text-xl font-extrabold">
                  {customer.reservationCount}
                </p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  Reservations
                </p>
              </div>

              <div
                className="col-span-2 rounded-xl border p-3"
                style={{ borderColor: "var(--border)" }}
              >
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  Total paid spending
                </p>
                <p className="mt-1 text-xl font-extrabold">
                  {formatCurrency(customer.totalSpent)}
                </p>
              </div>
            </div>
          </section>

          {(customer.rating !== null || customer.comment) && (
            <section>
              <h3 className="mb-3 text-sm font-bold">Customer feedback</h3>

              <div
                className="rounded-xl border p-3"
                style={{ borderColor: "var(--border)" }}
              >
                {customer.rating !== null && (
                  <div className="flex items-center gap-2">
                    <Star size={15} style={{ color: "var(--accent)" }} />
                    <span className="text-sm font-semibold">
                      {customer.rating}
                    </span>
                  </div>
                )}

                {customer.comment && (
                  <p
                    className="mt-2 text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {customer.comment}
                  </p>
                )}
              </div>
            </section>
          )}

          <section>
            <h3 className="mb-3 text-sm font-bold">
              Order history ({customer.orderCount})
            </h3>
            <OrderHistory orders={customer.orders} />
          </section>

          <section>
            <h3 className="mb-3 text-sm font-bold">
              Reservation history ({customer.reservationCount})
            </h3>
            <ReservationHistory reservations={customer.reservations} />
          </section>
        </div>
      </aside>
    </div>
  );
}
