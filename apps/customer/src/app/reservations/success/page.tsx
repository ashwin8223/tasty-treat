import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  CheckCircle2,
  CalendarDays,
  Clock3,
  Users,
  UtensilsCrossed,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

import { supabase } from "../../../data/supabase";
import { createClient as createSupabaseServerClient } from "../../../data/supabase-server";

export const metadata: Metadata = {
  title: "Reservation Confirmation",
  description:
    "Your Tasty Treat reservation request has been received. Review your reservation details and check its current status.",
};

type ReservationSuccessPageProps = {
  searchParams: Promise<{
    reservationNumber?: string;
  }>;
};

function formatReservationDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);

  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatReservationTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date();

  date.setHours(hours, minutes, 0, 0);

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatReservationType(type: string) {
  const labels: Record<string, string> = {
    "regular-table": "Regular table",
    "private-dining": "Private dining",
    "party-hall": "Party hall",
  };

  return labels[type] ?? "Reservation";
}

export default async function ReservationSuccessPage({
  searchParams,
}: ReservationSuccessPageProps) {
  const { reservationNumber } = await searchParams;

  const reservationNumberPattern =
    /^TT-RSV-[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}$/i;

  if (!reservationNumber || !reservationNumberPattern.test(reservationNumber)) {
    redirect("/reservations");
  }

  // Check whether the visitor is authenticated.
  const supabaseServer = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabaseServer.auth.getUser();

  const { data: reservation, error } = await supabase
    .from("reservations")
    .select(
      "reservationNumber, reservationType, reservationDate, startTime, guestCount, status",
    )
    .eq("reservationNumber", reservationNumber)
    .single();

  if (error || !reservation) {
    redirect("/reservations");
  }

  const reservationStatus = reservation.status
    ? reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)
    : "Pending";

  const reservationDate = reservation.reservationDate
    ? formatReservationDate(reservation.reservationDate)
    : "Not specified";

  const reservationTime = reservation.startTime
    ? formatReservationTime(reservation.startTime)
    : "Not specified";

  return (
    <section className="mx-auto grid min-h-[65vh] w-[min(1160px,calc(100%-48px))] place-items-center pt-18.75 pb-25 max-[700px]:w-[min(calc(100%-32px),560px)] max-[700px]:pt-13.75 max-[700px]:pb-17.5">
      <div className="mx-auto w-[min(100%,540px)] rounded-2xl border border-line bg-[radial-gradient(circle_at_50%_0%,rgba(232,117,50,0.1),transparent_36%),var(--surface)] p-10.5 text-center max-[480px]:px-5 max-[480px]:py-7.5">
        <div className="mx-auto mb-6.25 grid h-19.5 w-19.5 place-items-center rounded-full border border-accent/25 bg-accent/12 text-accent">
          <CheckCircle2 size={42} strokeWidth={1.6} />
        </div>

        <span className="inline-flex items-center justify-center gap-2 text-[10px] font-extrabold tracking-[0.16em] text-accent">
          <span className="h-1.75 w-1.75 rounded-full bg-accent shadow-[0_0_0_5px_rgba(232,117,50,0.16)]" />
          RESERVATION REQUEST RECEIVED
        </span>

        <h1 className="mt-5.5 mb-3.5 text-[clamp(42px,6vw,58px)] leading-[1.05] tracking-[-0.07em] max-[480px]:text-[43px]">
          Your table,
          <br />
          <span className="text-accent">awaits you.</span>
        </h1>

        <p className="mx-auto mb-7 max-w-97.5 text-[13px] leading-[1.8] text-muted">
          Thank you for choosing Tasty Treat! We&apos;ve received your
          reservation request. Our team will review it and confirm your booking.
        </p>

        <div className="mb-5.5 grid gap-2.25 rounded-[9px] border border-dashed border-accent/40 bg-surface-2 p-5">
          <span className="text-[9px] font-[750] tracking-[0.14em] text-muted">
            YOUR RESERVATION NUMBER
          </span>

          <strong className="break-all text-[20px] tracking-[0.06em] text-accent">
            {reservation.reservationNumber}
          </strong>
        </div>

        <div className="px-0.75 text-left">
          <div className="flex items-center justify-between gap-3.75 border-b border-line py-3.75 max-[480px]:gap-2">
            <span className="inline-flex items-center gap-2.25 text-[11px] text-muted">
              <CalendarDays size={17} className="text-accent" />
              Reservation date
            </span>

            <strong className="text-right text-[11px] text-foreground">
              {reservationDate}
            </strong>
          </div>

          <div className="flex items-center justify-between gap-3.75 border-b border-line py-3.75 max-[480px]:gap-2">
            <span className="inline-flex items-center gap-2.25 text-[11px] text-muted">
              <Clock3 size={17} className="text-accent" />
              Preferred time
            </span>

            <strong className="text-right text-[11px] text-foreground">
              {reservationTime}
            </strong>
          </div>

          <div className="flex items-center justify-between gap-3.75 border-b border-line py-3.75 max-[480px]:gap-2">
            <span className="inline-flex items-center gap-2.25 text-[11px] text-muted">
              <Users size={17} className="text-accent" />
              Number of guests
            </span>

            <strong className="text-right text-[11px] text-foreground">
              {reservation.guestCount}
              {Number(reservation.guestCount) === 50 ? "+" : ""}
            </strong>
          </div>

          <div className="flex items-center justify-between gap-3.75 border-b border-line py-3.75 max-[480px]:gap-2">
            <span className="inline-flex items-center gap-2.25 text-[11px] text-muted">
              <UtensilsCrossed size={17} className="text-accent" />
              Reservation type
            </span>

            <strong className="text-right text-[11px] text-foreground">
              {formatReservationType(reservation.reservationType)}
            </strong>
          </div>

          <div className="flex items-center justify-between gap-3.75 pt-5 pb-3.75 max-[480px]:gap-2">
            <span className="text-[11px] font-bold text-foreground">
              Reservation status
            </span>

            <strong className="text-right text-[11px] font-semibold text-accent">
              {reservationStatus}
            </strong>
          </div>
        </div>

        <p className="mt-3.5 mb-6.25 text-[10px] leading-[1.7] text-muted">
          Your reservation is not confirmed yet. We&apos;ll update its status
          once the restaurant reviews your request.
        </p>

        <div className="grid gap-2.75">
          {user && (
            <Link
              href="/account"
              className="inline-flex min-h-12.25 w-full items-center justify-center gap-2.5 rounded-lg border border-transparent bg-accent px-5.25 text-[13px] font-bold text-[#17130f] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent-hover"
            >
              View my account
              <ArrowRight size={16} />
            </Link>
          )}

          <Link
            href="/menu"
            className="inline-flex min-h-12.25 w-full items-center justify-center gap-2.5 rounded-lg border border-white/35 bg-black/18 px-5.25 text-[13px] font-bold text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5"
          >
            <ShoppingBag size={16} />
            Explore the menu
          </Link>
        </div>

        <p className="mt-6.75 mb-0 text-[10px] tracking-[0.04em] text-[#777d75]">
          Made with love. Served with care.
        </p>
      </div>
    </section>
  );
}
