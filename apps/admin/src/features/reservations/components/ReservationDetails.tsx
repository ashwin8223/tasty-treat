import { CalendarDays, Clock3, Users } from "lucide-react";

import type { Reservation } from "../types";

type ReservationDetailsProps = {
  reservation: Reservation;
};

function formatDate(date: string) {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function formatTime(time: string) {
  if (!time) return "—";

  const [hours, minutes] = time.split(":");
  const date = new Date();

  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function ReservationDetails({ reservation }: ReservationDetailsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-3">
      <div className="flex items-center gap-3">
        <CalendarDays size={17} style={{ color: "var(--accent)" }} />

        <div>
          <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>
            Reservation date
          </p>

          <p className="text-xs font-semibold">
            {formatDate(reservation.date)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Clock3 size={17} style={{ color: "var(--accent)" }} />

        <div>
          <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>
            Reservation time
          </p>

          <p className="text-xs font-semibold">
            {formatTime(reservation.startTime)} –{" "}
            {formatTime(reservation.endTime)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Users size={17} style={{ color: "var(--accent)" }} />

        <div>
          <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>
            Guests
          </p>

          <p className="text-xs font-semibold">{reservation.party ?? "—"}</p>
        </div>
      </div>
    </div>
  );
}
