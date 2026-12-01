"use client";

import Link from "next/link";
import { CalendarDays, Clock3, Users, UtensilsCrossed } from "lucide-react";

import AccountSectionHeading from "./AccountSectionHeading";
import type { AccountReservation } from "../types/account";

type AccountReservationsSectionProps = {
  reservations: AccountReservation[];
};

const statusStyles: Record<string, string> = {
  pending: "bg-amber-500/10 text-amber-600",
  confirmed: "bg-green-500/10 text-green-600",
  rejected: "bg-red-500/10 text-red-600",
  cancelled: "bg-gray-500/10 text-gray-500",
  completed: "bg-blue-500/10 text-blue-600",
};

function formatDate(date: string | null) {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(`${date}T12:00:00`);

  if (Number.isNaN(parsedDate.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
}

function formatTime(time: string | null) {
  if (!time) return "Time unavailable";

  const match = time.match(/^([01]\d|2[0-3]):([0-5]\d)/);

  if (!match) return time;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  return new Intl.DateTimeFormat("en", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(2000, 0, 1, hours, minutes));
}

function formatReservationType(type: string | null) {
  const labels: Record<string, string> = {
    "regular-table": "Regular table",
    "private-dining": "Private dining",
    "party-hall": "Party hall",
  };

  return type ? (labels[type] ?? type) : "Not specified";
}

function formatStatus(status: string | null) {
  if (!status) return "Unknown";

  return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
}

export default function AccountReservationsSection({
  reservations,
}: AccountReservationsSectionProps) {
  return (
    <div>
      <AccountSectionHeading
        eyebrow="RESERVATION HISTORY"
        title="My reservations"
        description="View your reservation details and keep track of their status."
      />

      {reservations.length === 0 ? (
        <div className="rounded-2xl border border-(--border) bg-(--surface) px-6 py-12 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-(--surface-2) text-(--accent)">
            <CalendarDays size={25} />
          </span>

          <h3 className="mt-5 text-base font-semibold text-(--foreground)">
            No reservations yet
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-(--muted)">
            Your table reservations will appear here once you make a booking
            with Tasty Treat.
          </p>

          <Link
            href="/reservations"
            className="mt-5 inline-flex items-center justify-center rounded-xl bg-(--accent) px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Make a reservation
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {reservations.map((reservation) => {
            const normalizedStatus = reservation.status?.toLowerCase() ?? "";
            const statusClass =
              statusStyles[normalizedStatus] ??
              "bg-(--surface-2) text-(--muted)";

            return (
              <article
                key={reservation.id}
                className="rounded-2xl border border-(--border) bg-(--surface) p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-(--muted)">
                      Reservation reference
                    </p>

                    <p className="mt-1 break-all text-sm font-bold text-(--foreground)">
                      {reservation.reservationNumber ?? "Reference unavailable"}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusClass}`}
                  >
                    {formatStatus(reservation.status)}
                  </span>
                </div>

                <div className="mt-5 grid gap-4 border-t border-(--border) pt-5 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <CalendarDays
                      size={18}
                      className="mt-0.5 shrink-0 text-(--accent)"
                    />
                    <div>
                      <p className="text-xs text-(--muted)">Reservation date</p>
                      <p className="mt-1 text-sm font-semibold text-(--foreground)">
                        {formatDate(reservation.reservationDate)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock3
                      size={18}
                      className="mt-0.5 shrink-0 text-(--accent)"
                    />
                    <div>
                      <p className="text-xs text-(--muted)">Reservation time</p>
                      <p className="mt-1 text-sm font-semibold text-(--foreground)">
                        {formatTime(reservation.startTime)}
                        {" – "}
                        {formatTime(reservation.endTime)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users
                      size={18}
                      className="mt-0.5 shrink-0 text-(--accent)"
                    />
                    <div>
                      <p className="text-xs text-(--muted)">Guests</p>
                      <p className="mt-1 text-sm font-semibold text-(--foreground)">
                        {reservation.guestCount ?? "Not specified"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <UtensilsCrossed
                      size={18}
                      className="mt-0.5 shrink-0 text-(--accent)"
                    />
                    <div>
                      <p className="text-xs text-(--muted)">Reservation type</p>
                      <p className="mt-1 text-sm font-semibold text-(--foreground)">
                        {formatReservationType(reservation.reservationType)}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
