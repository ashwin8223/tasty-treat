import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { createClient } from "@/data/supabase-server";
import {
  getCustomerAddresses,
  getCustomerByAuthUserId,
} from "@/features/customers/api/apiCustomers";
import { getRestaurantSettings } from "@/features/settings/api/apiSettings";
import { CheckoutForm } from "@/features/checkout";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Complete your Tasty Treat order. Review your delivery details, select an address and place your order with cash on delivery.",
};

export default async function CheckoutPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || !user.email) {
    redirect("/login?callbackUrl=%2Fcheckout");
  }

  const [settings, addresses, customer] = await Promise.all([
    getRestaurantSettings(),
    getCustomerAddresses(),
    getCustomerByAuthUserId(user.id),
  ]);

  return (
    <CheckoutForm
      email={user.email}
      settings={settings}
      addresses={addresses}
      customerAddress={customer?.address ?? ""}
      customerCity={customer?.city ?? ""}
    />
  );
}
