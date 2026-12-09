import { CalendarDays, Clock3, Users } from "lucide-react";

import type { Reservation } from "../types";

type ReservationsStatsProps = {
  reservations: Reservation[];
  isLoading: boolean;
  isError: boolean;
};

function getToday(): string {
  const date = new Date();

  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function ReservationsStats({
  reservations,
  isLoading,
  isError,
}: ReservationsStatsProps) {
  const todayReservations = reservations.filter(
    (reservation) => reservation.date === getToday(),
  );

  const guestsExpected = todayReservations.reduce(
    (total, reservation) => total + (reservation.party ?? 0),
    0,
  );

  const awaitingConfirmation = reservations.filter(
    (reservation) => reservation.status === "Pending",
  ).length;

  const stats = [
    {
      label: "Today's reservations",
      value: todayReservations.length,
      icon: CalendarDays,
    },
    {
      label: "Guests expected",
      value: guestsExpected,
      icon: Users,
    },
    {
      label: "Awaiting confirmation",
      value: awaitingConfirmation,
      icon: Clock3,
    },
  ];

  return (
    <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {stats.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="rounded-xl border p-4 shadow-(--shadow)"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-[11px] font-semibold"
              style={{ color: "var(--text-secondary)" }}
            >
              {label}
            </span>

            <Icon size={18} style={{ color: "var(--accent)" }} />
          </div>

          <p className="mb-0 mt-3 text-2xl font-extrabold">
            {isLoading || isError ? "—" : value}
          </p>
        </div>
      ))}
    </div>
  );
}
