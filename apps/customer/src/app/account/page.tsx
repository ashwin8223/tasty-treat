import { redirect } from "next/navigation";

import AccountDashboard from "@/features/account/AccountDashboard";
import {
  getCustomerByAuthUserId,
  getCustomerReservations,
  getCustomerAddresses,
} from "@/data/data-service";
import { createClient as createSupabaseServerClient } from "@/data/supabase-server";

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

  return <AccountDashboard reservations={reservations} addresses={addresses} />;
}
