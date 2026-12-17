import "server-only";

import { createClient as createSupabaseServerClient } from "@/data/supabase-server";

export type ReservationSettings = {
  openingTime: string;
  closingTime: string;
  reservationDuration: number;
};

export type CustomerReservation = {
  id: number;
  reservationNumber: string | null;
  reservationDate: string | null;
  startTime: string | null;
  endTime: string | null;
  guestCount: number | null;
  reservationType: string | null;
  status: string | null;
};

export type ReservationConfirmation = Pick<
  CustomerReservation,
  | "reservationNumber"
  | "reservationType"
  | "reservationDate"
  | "startTime"
  | "guestCount"
  | "status"
>;

export async function getReservationSettings(): Promise<ReservationSettings> {
  const supabaseServer = await createSupabaseServerClient();

  const { data, error } = await supabaseServer
    .from("settings")
    .select("openingTime, closingTime, reservationDuration")
    .single();

  if (error || !data) {
    console.error("Reservation settings retrieval failed:", error);
    throw new Error("Reservation settings could not be retrieved");
  }

  const openingTime = data.openingTime;
  const closingTime = data.closingTime;
  const reservationDuration = Number(data.reservationDuration);
  const timePattern = /^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/;

  if (
    !openingTime ||
    !closingTime ||
    !timePattern.test(openingTime) ||
    !timePattern.test(closingTime) ||
    data.reservationDuration == null ||
    !Number.isInteger(reservationDuration) ||
    reservationDuration <= 0
  ) {
    throw new Error("Reservation settings contain invalid values");
  }

  return {
    openingTime,
    closingTime,
    reservationDuration,
  };
}

export async function getCustomerReservations(
  customerId: number,
): Promise<CustomerReservation[]> {
  const supabaseServer = await createSupabaseServerClient();

  const { data, error } = await supabaseServer
    .from("reservations")
    .select(
      `
      id,
      reservationNumber,
      reservationDate,
      startTime,
      endTime,
      guestCount,
      reservationType,
      status
    `,
    )
    .eq("customerId", customerId)
    .order("reservationDate", { ascending: false })
    .order("startTime", { ascending: false });

  if (error) {
    console.error("Customer reservations retrieval failed:", error);
    throw new Error("Reservation history could not be retrieved");
  }

  return data as CustomerReservation[];
}

export async function getReservationByNumber(
  reservationNumber: string,
): Promise<ReservationConfirmation | null> {
  const supabaseServer = await createSupabaseServerClient();

  const { data, error } = await supabaseServer
    .from("reservations")
    .select(
      "reservationNumber, reservationType, reservationDate, startTime, guestCount, status",
    )
    .eq("reservationNumber", reservationNumber)
    .maybeSingle();

  if (error) {
    console.error("Reservation confirmation retrieval failed:", error);
    throw new Error("Reservation confirmation could not be retrieved");
  }

  return data;
}
