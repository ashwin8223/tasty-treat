"use server";

import { randomUUID } from "crypto";

import { createClient as createSupabaseServerClient } from "@/data/supabase-server";
import { supabase } from "@/data/supabase";
import { getReservationSettings } from "@/features/reservations/api/apiReservations";

import type { ReservationSettings } from "@/features/reservations/api/apiReservations";

type ReservationData = {
  reservationType: "regular-table" | "private-dining" | "party-hall";
  guestCount: string;
  reservationDate: string;
  reservationTime: string;
  fullName: string;
  email: string;
  phone: string;
  specialRequests: string;
};

const RESERVATION_TYPES = [
  "regular-table",
  "private-dining",
  "party-hall",
] as const;

const GUEST_OPTIONS: Record<ReservationData["reservationType"], string[]> = {
  "regular-table": ["1", "2", "3", "4", "5", "6", "7", "8"],
  "private-dining": ["2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
  "party-hall": ["8", "10", "12", "15", "20", "25", "30", "40", "50", "50+"],
};

const RESERVATION_INTERVAL_MINUTES = 15;

function timeToMinutes(time: string): number {
  const match = time.match(
    /^([01]\d|2[0-3]):([0-5]\d)(?::[0-5]\d(?:\.\d+)?)?$/,
  );

  if (!match) {
    throw new Error("Restaurant operating hours are configured incorrectly");
  }

  return Number(match[1]) * 60 + Number(match[2]);
}

function minutesToTime(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00`;
}

function calculateReservationEndTime(
  startTime: string,
  openingTime: string,
  closingTime: string,
  duration: number,
): string {
  const start = timeToMinutes(startTime);
  const opening = timeToMinutes(openingTime);
  const closing = timeToMinutes(closingTime);

  if (!Number.isInteger(duration) || duration <= 0 || closing <= opening) {
    throw new Error(
      "Restaurant reservation settings are configured incorrectly",
    );
  }

  const end = start + duration;

  if (
    start < opening ||
    end > closing ||
    (start - opening) % RESERVATION_INTERVAL_MINUTES !== 0
  ) {
    throw new Error(
      "The selected reservation time is outside our available booking times. Please choose another time.",
    );
  }

  return minutesToTime(end);
}

function validateReservation(
  data: ReservationData,
  settings: ReservationSettings,
) {
  const reservationType = String(data.reservationType ?? "");
  const guestCount = String(data.guestCount ?? "").trim();
  const reservationDate = String(data.reservationDate ?? "").trim();
  const reservationTime = String(data.reservationTime ?? "").trim();
  const fullName = String(data.fullName ?? "").trim();
  const email = String(data.email ?? "")
    .trim()
    .toLowerCase();
  const phone = String(data.phone ?? "").trim();
  const specialRequests = String(data.specialRequests ?? "").trim();

  if (
    !RESERVATION_TYPES.includes(
      reservationType as ReservationData["reservationType"],
    )
  ) {
    throw new Error("Please select a valid reservation type");
  }

  const validReservationType =
    reservationType as ReservationData["reservationType"];

  if (!GUEST_OPTIONS[validReservationType].includes(guestCount)) {
    throw new Error("Please select a valid guest count");
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(reservationDate)) {
    throw new Error("Please select a valid reservation date");
  }

  const [year, month, day] = reservationDate.split("-").map(Number);
  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  if (
    parsedDate.getUTCFullYear() !== year ||
    parsedDate.getUTCMonth() !== month - 1 ||
    parsedDate.getUTCDate() !== day
  ) {
    throw new Error("Please select a valid reservation date");
  }

  const today = new Date();
  const todayDate = new Date(
    Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()),
  );

  if (parsedDate < todayDate) {
    throw new Error("Please choose today or a future date");
  }

  const timeMatch = reservationTime.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/);

  if (!timeMatch) {
    throw new Error("Please select a valid reservation time");
  }

  let hours = Number(timeMatch[1]);
  const minutes = Number(timeMatch[2]);

  if (hours < 1 || hours > 12 || minutes < 0 || minutes > 59) {
    throw new Error("Please select a valid reservation time");
  }

  if (timeMatch[3] === "PM" && hours !== 12) hours += 12;
  if (timeMatch[3] === "AM" && hours === 12) hours = 0;

  const startTime = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00`;

  // Validate the selected time against the current database settings.
  calculateReservationEndTime(
    startTime,
    settings.openingTime,
    settings.closingTime,
    settings.reservationDuration,
  );

  if (fullName.length < 2 || fullName.length > 100) {
    throw new Error("Please enter a valid full name");
  }

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Please enter a valid email address");
  }

  const phoneDigits = phone.replace(/\D/g, "");

  if (phone && (phoneDigits.length < 7 || phoneDigits.length > 15)) {
    throw new Error("Please enter a valid phone number");
  }

  if (specialRequests.length > 1000) {
    throw new Error("Special requests cannot exceed 1000 characters");
  }

  return {
    reservationType: validReservationType,
    guestCount: guestCount === "50+" ? 50 : Number(guestCount),
    reservationDate,
    startTime,
    fullName,
    email,
    phone: phone || null,
    specialRequests: specialRequests || null,
  };
}

export async function createReservation(data: ReservationData) {
  const settings = await getReservationSettings();
  const reservation = validateReservation(data, settings);

  const endTime = calculateReservationEndTime(
    reservation.startTime,
    settings.openingTime,
    settings.closingTime,
    settings.reservationDuration,
  );

  const supabaseServer = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabaseServer.auth.getUser();

  if (authError && authError.name !== "AuthSessionMissingError") {
    console.error("Reservation authentication check failed:", authError);
    throw new Error("Your reservation could not be processed");
  }

  let customerId: number | null = null;

  if (user) {
    const { data: customer, error } = await supabaseServer
      .from("customers")
      .select("id")
      .eq("authUserId", user.id)
      .single();

    if (error || !customer) {
      console.error("Reservation customer lookup failed:", error);
      throw new Error("Your customer account could not be retrieved");
    }

    customerId = customer.id;
  } else {
    const { data: existingCustomer, error } = await supabase
      .from("customers")
      .select("id, authUserId")
      .eq("email", reservation.email)
      .maybeSingle();

    if (error) {
      console.error("Reservation customer lookup failed:", error);
      throw new Error("Your reservation could not be processed");
    }

    if (existingCustomer?.authUserId) {
      throw new Error(
        "Please sign in to make a reservation using this email address.",
      );
    }

    if (existingCustomer) {
      customerId = existingCustomer.id;

      const { error: updateError } = await supabase
        .from("customers")
        .update({
          fullName: reservation.fullName,
          phone: reservation.phone,
        })
        .eq("id", customerId);

      if (updateError) {
        console.error("Guest customer update failed:", updateError);
        throw new Error("Your reservation could not be processed");
      }
    } else {
      const { data: newCustomer, error: insertError } = await supabase
        .from("customers")
        .insert({
          fullName: reservation.fullName,
          email: reservation.email,
          phone: reservation.phone,
        })
        .select("id")
        .single();

      if (insertError || !newCustomer) {
        console.error("Guest customer creation failed:", insertError);
        throw new Error("Your reservation could not be processed");
      }

      customerId = newCustomer.id;
    }
  }

  const reservationNumber = `TT-RSV-${randomUUID().toUpperCase()}`;
  const reservationClient = user ? supabaseServer : supabase;

  const { data: createdReservation, error: reservationError } =
    await reservationClient
      .from("reservations")
      .insert({
        reservationNumber,
        customerId,
        reservationType: reservation.reservationType,
        reservationDate: reservation.reservationDate,
        startTime: reservation.startTime,
        endTime,
        guestCount: reservation.guestCount,
        status: "pending",
        occassion: reservation.specialRequests,
      })
      .select("id, reservationNumber")
      .single();

  if (reservationError || !createdReservation) {
    console.error("Reservation creation failed:", reservationError);
    throw new Error("Your reservation could not be created. Please try again.");
  }

  return {
    success: true,
    reservationId: createdReservation.id,
    reservationNumber: createdReservation.reservationNumber,
  };
}
