import type { Metadata } from "next";

import {
  ReservationsClient,
  type ReservationContactDetails,
} from "@/features/reservations";

import { createClient } from "@/data/supabase-server";
import { getReservationSettings } from "@/features/reservations/api/apiReservations";

export const metadata: Metadata = {
  title: "Table Reservations",
  description:
    "Reserve your table at Tasty Treat. Plan your next dining experience with friends and family and let us make your visit special.",
};

export default async function ReservationsPage() {
  const supabase = await createClient();

  const [
    {
      data: { user },
      error: authError,
    },
    reservationSettings,
  ] = await Promise.all([supabase.auth.getUser(), getReservationSettings()]);

  // A missing session is expected for guest reservations.
  if (authError && authError.name !== "AuthSessionMissingError") {
    console.error("Failed to retrieve authenticated user:", authError);
  }

  let contactDetails: ReservationContactDetails = {
    fullName: "",
    email: user?.email ?? "",
    phone: "",
  };

  if (user) {
    const { data: customer, error } = await supabase
      .from("customers")
      .select("fullName, email, phone")
      .eq("authUserId", user.id)
      .maybeSingle();

    if (error) {
      console.error("Failed to load reservation customer profile:", error);
    }

    if (customer) {
      contactDetails = {
        fullName: customer.fullName ?? "",
        email: customer.email ?? user.email ?? "",
        phone: customer.phone ?? "",
      };
    }
  }

  return (
    <ReservationsClient
      contactDetails={contactDetails}
      reservationSettings={reservationSettings}
    />
  );
}
