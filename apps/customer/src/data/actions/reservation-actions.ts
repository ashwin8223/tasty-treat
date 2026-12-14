"use server";

import { randomUUID } from "crypto";

import { createClient as createSupabaseServerClient } from "../supabase-server";
import { supabase } from "../supabase";
import { getReservationSettings } from "../data-service";

// Types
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

// Convert a PostgreSQL TIME value to minutes after midnight.
function timeToMinutes(time: string): number {
  const match = time.match(
    /^([01]\d|2[0-3]):([0-5]\d)(?::[0-5]\d(?:\.\d+)?)?$/,
  );

  if (!match) {
    throw new Error("Restaurant operating hours are configured incorrectly");
  }

  return Number(match[1]) * 60 + Number(match[2]);
}

// Convert minutes after midnight to PostgreSQL TIME format.
function minutesToTime(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00`;
}

// Validate reservation duration against restaurant operating hours.
function calculateReservationEndTime(
  startTime: string,
  openingTime: string,
  closingTime: string,
  reservationDuration: number,
): string {
  const startMinutes = timeToMinutes(startTime);
  const openingMinutes = timeToMinutes(openingTime);
  const closingMinutes = timeToMinutes(closingTime);

  if (
    !Number.isInteger(reservationDuration) ||
    reservationDuration <= 0 ||
    closingMinutes <= openingMinutes
  ) {
    throw new Error(
      "Restaurant reservation settings are configured incorrectly",
    );
  }

  const endMinutes = startMinutes + reservationDuration;

  if (startMinutes < openingMinutes || endMinutes > closingMinutes) {
    throw new Error(
      "The selected reservation time is outside our operating hours. Please choose another time.",
    );
  }

  return minutesToTime(endMinutes);
}

// Reservation validation
function validateReservation(data: ReservationData) {
  const reservationTypes = ["regular-table", "private-dining", "party-hall"];

  const guestOptions: Record<string, string[]> = {
    "regular-table": ["1", "2", "3", "4", "5", "6", "7", "8"],
    "private-dining": [
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
    ],
    "party-hall": ["8", "10", "12", "15", "20", "25", "30", "40", "50", "50+"],
  };

  const timeOptions = [
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
    "8:00 PM",
    "9:00 PM",
  ];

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

  if (!reservationTypes.includes(reservationType)) {
    throw new Error("Please select a valid reservation type");
  }

  if (!guestOptions[reservationType]?.includes(guestCount)) {
    throw new Error("Please select a valid guest count");
  }

  // Validate the calendar date.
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

  if (!timeOptions.includes(reservationTime)) {
    throw new Error("Please select a valid reservation time");
  }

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

  // Convert the selected time to PostgreSQL TIME format.
  const timeMatch = reservationTime.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/);

  if (!timeMatch) {
    throw new Error("Please select a valid reservation time");
  }

  let hours = Number(timeMatch[1]);
  const minutes = Number(timeMatch[2]);
  const period = timeMatch[3];

  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  const startTime = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00`;

  return {
    reservationType: reservationType as ReservationData["reservationType"],
    guestCount: guestCount === "50+" ? 50 : Number(guestCount),
    reservationDate,
    startTime,
    fullName,
    email,
    phone: phone || null,
    specialRequests: specialRequests || null,
  };
}

// Reservation creation
export async function createReservation(data: ReservationData) {
  const reservation = validateReservation(data);

  // Validate the reservation against current restaurant settings.
  const reservationSettings = await getReservationSettings();

  const endTime = calculateReservationEndTime(
    reservation.startTime,
    reservationSettings.openingTime,
    reservationSettings.closingTime,
    reservationSettings.reservationDuration,
  );

  // Check whether the request belongs to an authenticated customer.
  const supabaseServer = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabaseServer.auth.getUser();

  // A missing session is expected for guest reservations.
  if (authError && authError.name !== "AuthSessionMissingError") {
    console.error("Reservation authentication check failed:", authError);
    throw new Error("Your reservation could not be processed");
  }

  let customerId: number | null = null;

  if (user) {
    // Retrieve the authenticated customer's own record.
    const { data: customer, error: customerError } = await supabaseServer
      .from("customers")
      .select("id")
      .eq("authUserId", user.id)
      .single();

    if (customerError || !customer) {
      console.error("Reservation customer lookup failed:", customerError);
      throw new Error("Your customer account could not be retrieved");
    }

    customerId = customer.id;
  } else {
    // Retrieve an existing guest customer record.
    const { data: existingCustomer, error: customerLookupError } =
      await supabase
        .from("customers")
        .select("id, authUserId")
        .eq("email", reservation.email)
        .maybeSingle();

    if (customerLookupError) {
      console.error("Reservation customer lookup failed:", customerLookupError);
      throw new Error("Your reservation could not be processed");
    }

    if (existingCustomer?.authUserId) {
      throw new Error(
        "Please sign in to make a reservation using this email address.",
      );
    }

    if (existingCustomer) {
      customerId = existingCustomer.id;

      // Update the existing guest's contact details.
      const { error: customerUpdateError } = await supabase
        .from("customers")
        .update({
          fullName: reservation.fullName,
          phone: reservation.phone,
        })
        .eq("id", customerId);

      if (customerUpdateError) {
        console.error("Guest customer update failed:", customerUpdateError);
        throw new Error("Your reservation could not be processed");
      }
    } else {
      // Create a customer record for a new guest.
      const { data: newCustomer, error: customerInsertError } = await supabase
        .from("customers")
        .insert({
          fullName: reservation.fullName,
          email: reservation.email,
          phone: reservation.phone,
        })
        .select("id")
        .single();

      if (customerInsertError || !newCustomer) {
        console.error("Guest customer creation failed:", customerInsertError);
        throw new Error("Your reservation could not be processed");
      }

      customerId = newCustomer.id;
    }
  }

  // Generate a full UUID-based reservation reference.
  const reservationNumber = `TT-RSV-${randomUUID().toUpperCase()}`;

  // Use the authenticated client for customers and Service Role for guests.
  const reservationClient = user ? supabaseServer : supabase;

  // Create the reservation record.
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
