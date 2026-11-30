import { redirect } from "next/navigation";

import { createClient } from "@/data/supabase-server";
import { getRestaurantSettings } from "@/data/data-service";
import { CheckoutForm } from "@/features/checkout";

export default async function CheckoutPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || !user.email) {
    redirect("/login?callbackUrl=%2Fcheckout");
  }

  const settings = await getRestaurantSettings();

  return <CheckoutForm email={user.email} settings={settings} />;
}
