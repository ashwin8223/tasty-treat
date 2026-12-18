"use server";

import { createClient as createSupabaseServerClient } from "@/data/supabase-server";

const MAX_SAVED_ADDRESSES = 3;

type CustomerAddressInput = {
  label: string;
  address: string;
  city: string;
  latitude: number | null;
  longitude: number | null;
};

type ValidatedAddress = {
  label: string | null;
  address: string;
  city: string;
  latitude: number | null;
  longitude: number | null;
};

type AddressSaveResult =
  | { success: true; saved: true; addressId: number }
  | {
      success: true;
      saved: false;
      reason: "duplicate" | "limit_reached";
    };

async function getContext() {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error("You must be logged in to manage saved addresses");
  }

  return { supabase, userId: user.id };
}

function validateAddressId(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid address");
  }
}

function validateAddress(data: CustomerAddressInput): ValidatedAddress {
  const label = String(data.label ?? "").trim();
  const address = String(data.address ?? "").trim();
  const city = String(data.city ?? "").trim();
  const { latitude, longitude } = data;

  if (!address || address.length > 500) {
    throw new Error("Please enter a valid address");
  }

  if (!city || city.length > 100) {
    throw new Error("Please enter a valid city");
  }

  if (label.length > 50) {
    throw new Error("Address label cannot exceed 50 characters");
  }

  if ((latitude === null) !== (longitude === null)) {
    throw new Error("Please select a valid location");
  }

  if (
    latitude !== null &&
    longitude !== null &&
    (!Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180)
  ) {
    throw new Error("Please select a valid location");
  }

  return {
    label: label || null,
    address,
    city,
    latitude,
    longitude,
  };
}

function normalize(value: string) {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

function isDuplicate(
  existing: { address: string | null; city: string | null }[],
  address: ValidatedAddress,
) {
  return existing.some(
    (item) =>
      normalize(item.address ?? "") === normalize(address.address) &&
      normalize(item.city ?? "") === normalize(address.city),
  );
}

async function getAddresses(
  supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>,
  userId: string,
) {
  const { data, error } = await supabase
    .from("customerAddresses")
    .select("id, address, city")
    .eq("userId", userId);

  if (error) {
    console.error("Address lookup failed:", error);
    throw new Error("Your saved addresses could not be retrieved");
  }

  return data;
}

async function insertAddress(
  supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>,
  userId: string,
  address: ValidatedAddress,
  isDefault: boolean,
) {
  const { data, error } = await supabase
    .from("customerAddresses")
    .insert({ userId, ...address, isDefault })
    .select("id")
    .single();

  if (error || !data) {
    console.error("Address creation failed:", error);
    throw new Error("Your address could not be saved");
  }

  return data;
}

export async function saveCustomerAddressFromCheckout(
  data: CustomerAddressInput,
): Promise<AddressSaveResult> {
  const { supabase, userId } = await getContext();
  const address = validateAddress(data);
  const existing = await getAddresses(supabase, userId);

  if (isDuplicate(existing, address)) {
    return { success: true, saved: false, reason: "duplicate" };
  }

  if (existing.length >= MAX_SAVED_ADDRESSES) {
    return { success: true, saved: false, reason: "limit_reached" };
  }

  const result = await insertAddress(
    supabase,
    userId,
    address,
    existing.length === 0,
  );

  return { success: true, saved: true, addressId: result.id };
}

export async function addCustomerAddress(data: CustomerAddressInput) {
  const { supabase, userId } = await getContext();
  const address = validateAddress(data);
  const existing = await getAddresses(supabase, userId);

  if (existing.length >= MAX_SAVED_ADDRESSES) {
    throw new Error("You can save a maximum of 3 addresses");
  }

  const result = await insertAddress(
    supabase,
    userId,
    address,
    existing.length === 0,
  );

  return { success: true, addressId: result.id };
}

export async function updateCustomerAddress(
  addressId: number,
  data: CustomerAddressInput,
) {
  const { supabase, userId } = await getContext();

  validateAddressId(addressId);

  const address = validateAddress(data);

  const { data: updated, error } = await supabase
    .from("customerAddresses")
    .update(address)
    .eq("id", addressId)
    .eq("userId", userId)
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("Address update failed:", error);
    throw new Error("Your address could not be updated");
  }

  if (!updated) {
    throw new Error("Address not found");
  }

  return { success: true, addressId: updated.id };
}

export async function deleteCustomerAddress(addressId: number) {
  const { supabase, userId } = await getContext();

  validateAddressId(addressId);

  const { data: address, error: lookupError } = await supabase
    .from("customerAddresses")
    .select("id, isDefault")
    .eq("id", addressId)
    .eq("userId", userId)
    .maybeSingle();

  if (lookupError) {
    console.error("Address lookup before deletion failed:", lookupError);
    throw new Error("Your address could not be deleted");
  }

  if (!address) {
    throw new Error("Address not found");
  }

  const { data: deleted, error: deleteError } = await supabase
    .from("customerAddresses")
    .delete()
    .eq("id", addressId)
    .eq("userId", userId)
    .select("id")
    .maybeSingle();

  if (deleteError) {
    console.error("Address deletion failed:", deleteError);
    throw new Error("Your address could not be deleted");
  }

  if (!deleted) {
    throw new Error("Address not found");
  }

  if (address.isDefault) {
    const { data: next, error } = await supabase
      .from("customerAddresses")
      .select("id")
      .eq("userId", userId)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error("Replacement default lookup failed:", error);
      throw new Error(
        "The address was deleted, but a new default address could not be selected",
      );
    }

    if (next) {
      const { error: updateError } = await supabase
        .from("customerAddresses")
        .update({ isDefault: true })
        .eq("id", next.id)
        .eq("userId", userId);

      if (updateError) {
        console.error("Replacement default update failed:", updateError);
        throw new Error(
          "The address was deleted, but a new default address could not be selected",
        );
      }
    }
  }

  return { success: true };
}

export async function setDefaultCustomerAddress(addressId: number) {
  const { supabase, userId } = await getContext();

  validateAddressId(addressId);

  const { data: selected, error: lookupError } = await supabase
    .from("customerAddresses")
    .select("id, isDefault")
    .eq("id", addressId)
    .eq("userId", userId)
    .maybeSingle();

  if (lookupError || !selected) {
    throw new Error("Address not found");
  }

  if (selected.isDefault) {
    return { success: true };
  }

  const { data: previous, error: previousError } = await supabase
    .from("customerAddresses")
    .select("id")
    .eq("userId", userId)
    .eq("isDefault", true)
    .maybeSingle();

  if (previousError) {
    console.error("Default address lookup failed:", previousError);
    throw new Error("Your default address could not be changed");
  }

  const { error: clearError } = await supabase
    .from("customerAddresses")
    .update({ isDefault: false })
    .eq("userId", userId)
    .eq("isDefault", true);

  if (clearError) {
    console.error("Default address reset failed:", clearError);
    throw new Error("Your default address could not be changed");
  }

  const { error: setError } = await supabase
    .from("customerAddresses")
    .update({ isDefault: true })
    .eq("id", addressId)
    .eq("userId", userId);

  if (setError) {
    console.error("New default address update failed:", setError);

    if (previous) {
      const { error: restoreError } = await supabase
        .from("customerAddresses")
        .update({ isDefault: true })
        .eq("id", previous.id)
        .eq("userId", userId);

      if (restoreError) {
        console.error("Default address restoration failed:", restoreError);
      }
    }

    throw new Error("Your default address could not be changed");
  }

  return { success: true };
}
