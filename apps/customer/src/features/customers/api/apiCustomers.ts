import "server-only";

import { createClient as createSupabaseServerClient } from "@/data/supabase-server";

export type Customer = {
  id: number;
  created_at: string;
  fullName: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  rating: number | null;
  comment: string | null;
  authUserId: string | null;
};

export type CustomerAddress = {
  id: number;
  created_at: string;
  label: string | null;
  address: string | null;
  city: string | null;
  latitude: number | null;
  longitude: number | null;
  isDefault: boolean;
};

export async function getCustomerByAuthUserId(
  authUserId: string,
): Promise<Customer | null> {
  const supabaseServer = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabaseServer.auth.getUser();

  if (authError || !user || user.id !== authUserId) {
    throw new Error("You are not authorized to retrieve this customer");
  }

  const { data, error } = await supabaseServer
    .from("customers")
    .select("*")
    .eq("authUserId", user.id)
    .maybeSingle();

  if (error) {
    console.error("Customer retrieval failed:", error);
    throw new Error("Customer could not be retrieved");
  }

  return data as Customer | null;
}

export async function getCustomerAddresses(): Promise<CustomerAddress[]> {
  const supabaseServer = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabaseServer.auth.getUser();

  if (authError || !user) {
    throw new Error("You must be logged in to retrieve saved addresses");
  }

  const { data, error } = await supabaseServer
    .from("customerAddresses")
    .select(
      "id, created_at, label, address, city, latitude, longitude, isDefault",
    )
    .eq("userId", user.id)
    .order("isDefault", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Saved addresses retrieval failed:", error);
    throw new Error("Saved addresses could not be retrieved");
  }

  return data as CustomerAddress[];
}
