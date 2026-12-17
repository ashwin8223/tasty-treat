import "server-only";

import { createClient as createSupabaseServerClient } from "@/data/supabase-server";

export type RestaurantSettings = {
  deliveryFee: number;
  minimumOrderAmount: number;
  taxRate: number;
};

export async function getRestaurantSettings(): Promise<RestaurantSettings> {
  const supabaseServer = await createSupabaseServerClient();

  const { data, error } = await supabaseServer
    .from("settings")
    .select("deliveryFee, minimumOrderAmount, taxRate")
    .single();

  if (error || !data) {
    console.error("Settings retrieval failed:", error);
    throw new Error("Restaurant settings could not be retrieved");
  }

  const deliveryFee = Number(data.deliveryFee);
  const minimumOrderAmount = Number(data.minimumOrderAmount);
  const taxRate = Number(data.taxRate);

  if (
    data.deliveryFee == null ||
    data.minimumOrderAmount == null ||
    data.taxRate == null ||
    !Number.isFinite(deliveryFee) ||
    !Number.isFinite(minimumOrderAmount) ||
    !Number.isFinite(taxRate) ||
    deliveryFee < 0 ||
    minimumOrderAmount < 0 ||
    taxRate < 0 ||
    taxRate > 1
  ) {
    throw new Error("Restaurant settings contain invalid values");
  }

  return {
    deliveryFee,
    minimumOrderAmount,
    taxRate,
  };
}
