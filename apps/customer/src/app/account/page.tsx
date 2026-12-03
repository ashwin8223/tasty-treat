import type { Metadata } from "next";
import { redirect } from "next/navigation";

import AccountDashboard from "@/features/account/AccountDashboard";
import {
  getCustomerByAuthUserId,
  getCustomerReservations,
  getCustomerAddresses,
} from "@/data/data-service";
import { createClient as createSupabaseServerClient } from "@/data/supabase-server";

export const metadata: Metadata = {
  title: "My Account",
  description:
    "Manage your Tasty Treat account, update your personal details, manage saved addresses and view your reservations.",
};

export default async function AccountPage() {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?callbackUrl=%2Faccount");
  }

  const customer = await getCustomerByAuthUserId(user.id);

  const reservations = customer
    ? await getCustomerReservations(customer.id)
    : [];

  const addresses = await getCustomerAddresses();

  const providers = user.app_metadata?.providers;

  const hasEmailPassword =
    user.app_metadata?.provider === "email" ||
    (Array.isArray(providers) && providers.includes("email"));

  return (
    <AccountDashboard
      customer={customer}
      authEmail={user.email ?? null}
      reservations={reservations}
      addresses={addresses}
      hasEmailPassword={hasEmailPassword}
    />
  );
}
