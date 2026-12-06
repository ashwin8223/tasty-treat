"use server";

import { createClient as createSupabaseServerClient } from "../supabase-server";

// Types
type CustomerAddressInput = {
  label: string;
  address: string;
  city: string;
  latitude: number | null;
  longitude: number | null;
};

// Authenticate the customer before performing address operations.
async function getAuthenticatedContext() {
  const supabaseServer = await createSupabaseServerClient();

  const {
    data: { user },
    error,
  } = await supabaseServer.auth.getUser();

  if (error || !user) {
    throw new Error("You must be logged in to manage saved addresses");
  }

  return {
    supabaseServer,
    userId: user.id,
  };
}

// Validate address details on the server.
function validateCustomerAddress(data: CustomerAddressInput) {
  const label = String(data.label ?? "").trim();
  const address = String(data.address ?? "").trim();
  const city = String(data.city ?? "").trim();

  const latitude = data.latitude;
  const longitude = data.longitude;

  if (!address || address.length > 500) {
    throw new Error("Please enter a valid address");
  }

  if (!city || city.length > 100) {
    throw new Error("Please enter a valid city");
  }

  if (label.length > 50) {
    throw new Error("Address label cannot exceed 50 characters");
  }

  const hasLatitude = latitude !== null;
  const hasLongitude = longitude !== null;

  if (hasLatitude !== hasLongitude) {
    throw new Error("Please select a valid location");
  }

  if (
    hasLatitude &&
    hasLongitude &&
    (typeof latitude !== "number" ||
      typeof longitude !== "number" ||
      !Number.isFinite(latitude) ||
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

// Normalize address text when checking for duplicates.
function normalizeAddress(value: string) {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

// Save an address submitted during checkout.
export async function saveCustomerAddressFromCheckout(
  data: CustomerAddressInput,
) {
  const { supabaseServer, userId } = await getAuthenticatedContext();
  const addressData = validateCustomerAddress(data);

  const { data: existingAddresses, error: lookupError } = await supabaseServer
    .from("customerAddresses")
    .select("id, address, city")
    .eq("userId", userId);

  if (lookupError) {
    console.error("Checkout address lookup failed:", lookupError);
    throw new Error("Your saved addresses could not be checked");
  }

  // Avoid saving an address that already exists for this customer.
  const isDuplicate = existingAddresses.some(
    (existingAddress) =>
      normalizeAddress(existingAddress.address ?? "") ===
        normalizeAddress(addressData.address) &&
      normalizeAddress(existingAddress.city ?? "") ===
        normalizeAddress(addressData.city),
  );

  if (isDuplicate) {
    return {
      success: true,
      saved: false,
      reason: "duplicate" as const,
    };
  }

  // Respect the existing three-address limit.
  if (existingAddresses.length >= 3) {
    return {
      success: true,
      saved: false,
      reason: "limit_reached" as const,
    };
  }

  // Only make this address the default if the customer has no saved addresses.
  const isDefault = existingAddresses.length === 0;

  const { data: newAddress, error: insertError } = await supabaseServer
    .from("customerAddresses")
    .insert({
      userId,
      ...addressData,
      isDefault,
    })
    .select("id")
    .single();

  if (insertError || !newAddress) {
    console.error("Checkout address creation failed:", insertError);
    throw new Error("Your address could not be saved");
  }

  return {
    success: true,
    saved: true,
    addressId: newAddress.id,
  };
}

// Add a saved address.
export async function addCustomerAddress(data: CustomerAddressInput) {
  const { supabaseServer, userId } = await getAuthenticatedContext();
  const addressData = validateCustomerAddress(data);

  const { data: existingAddresses, error: countError } = await supabaseServer
    .from("customerAddresses")
    .select("id")
    .eq("userId", userId);

  if (countError) {
    console.error("Address count lookup failed:", countError);
    throw new Error("Your saved addresses could not be retrieved");
  }

  if (existingAddresses.length >= 3) {
    throw new Error("You can save a maximum of 3 addresses");
  }

  // Make the first saved address the default automatically.
  const isDefault = existingAddresses.length === 0;

  const { data: newAddress, error } = await supabaseServer
    .from("customerAddresses")
    .insert({
      userId,
      ...addressData,
      isDefault,
    })
    .select("id")
    .single();

  if (error || !newAddress) {
    console.error("Address creation failed:", error);
    throw new Error("Your address could not be saved");
  }

  return {
    success: true,
    addressId: newAddress.id,
  };
}

// Update an existing saved address.
export async function updateCustomerAddress(
  addressId: number,
  data: CustomerAddressInput,
) {
  const { supabaseServer, userId } = await getAuthenticatedContext();

  if (!Number.isInteger(addressId) || addressId <= 0) {
    throw new Error("Invalid address");
  }

  const addressData = validateCustomerAddress(data);

  const { data: updatedAddress, error } = await supabaseServer
    .from("customerAddresses")
    .update(addressData)
    .eq("id", addressId)
    .eq("userId", userId)
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("Address update failed:", error);
    throw new Error("Your address could not be updated");
  }

  if (!updatedAddress) {
    throw new Error("Address not found");
  }

  return {
    success: true,
    addressId: updatedAddress.id,
  };
}

// Delete a saved address.
export async function deleteCustomerAddress(addressId: number) {
  const { supabaseServer, userId } = await getAuthenticatedContext();

  if (!Number.isInteger(addressId) || addressId <= 0) {
    throw new Error("Invalid address");
  }

  // Check whether the address being deleted is the current default.
  const { data: addressToDelete, error: lookupError } = await supabaseServer
    .from("customerAddresses")
    .select("id, isDefault")
    .eq("id", addressId)
    .eq("userId", userId)
    .maybeSingle();

  if (lookupError) {
    console.error("Address lookup before deletion failed:", lookupError);
    throw new Error("Your address could not be deleted");
  }

  if (!addressToDelete) {
    throw new Error("Address not found");
  }

  // Delete only an address owned by the authenticated customer.
  const { data: deletedAddress, error: deleteError } = await supabaseServer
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

  if (!deletedAddress) {
    throw new Error("Address not found");
  }

  // If the deleted address was the default, promote the most recently
  // created remaining address automatically.
  if (addressToDelete.isDefault) {
    const { data: nextDefaultAddress, error: nextAddressError } =
      await supabaseServer
        .from("customerAddresses")
        .select("id")
        .eq("userId", userId)
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(1)
        .maybeSingle();

    if (nextAddressError) {
      console.error(
        "Replacement default address lookup failed:",
        nextAddressError,
      );
      throw new Error(
        "The address was deleted, but a new default address could not be selected",
      );
    }

    // If no addresses remain, the address book correctly has no default.
    if (nextDefaultAddress) {
      const { error: defaultError } = await supabaseServer
        .from("customerAddresses")
        .update({ isDefault: true })
        .eq("id", nextDefaultAddress.id)
        .eq("userId", userId);

      if (defaultError) {
        console.error(
          "Replacement default address update failed:",
          defaultError,
        );
        throw new Error(
          "The address was deleted, but a new default address could not be selected",
        );
      }
    }
  }

  return {
    success: true,
  };
}

// Set a saved address as the default.
export async function setDefaultCustomerAddress(addressId: number) {
  const { supabaseServer, userId } = await getAuthenticatedContext();

  if (!Number.isInteger(addressId) || addressId <= 0) {
    throw new Error("Invalid address");
  }

  // Verify that the selected address belongs to the authenticated customer.
  const { data: selectedAddress, error: lookupError } = await supabaseServer
    .from("customerAddresses")
    .select("id, isDefault")
    .eq("id", addressId)
    .eq("userId", userId)
    .maybeSingle();

  if (lookupError || !selectedAddress) {
    throw new Error("Address not found");
  }

  if (selectedAddress.isDefault) {
    return { success: true };
  }

  // Remember the current default so it can be restored if necessary.
  const { data: previousDefault, error: previousError } = await supabaseServer
    .from("customerAddresses")
    .select("id")
    .eq("userId", userId)
    .eq("isDefault", true)
    .maybeSingle();

  if (previousError) {
    console.error("Default address lookup failed:", previousError);
    throw new Error("Your default address could not be changed");
  }

  // Clear the existing default first to respect the unique partial index.
  const { error: clearError } = await supabaseServer
    .from("customerAddresses")
    .update({ isDefault: false })
    .eq("userId", userId)
    .eq("isDefault", true);

  if (clearError) {
    console.error("Default address reset failed:", clearError);
    throw new Error("Your default address could not be changed");
  }

  const { error: setError } = await supabaseServer
    .from("customerAddresses")
    .update({ isDefault: true })
    .eq("id", addressId)
    .eq("userId", userId);

  if (setError) {
    console.error("New default address update failed:", setError);

    // Attempt to restore the previous default if the update fails.
    if (previousDefault) {
      const { error: restoreError } = await supabaseServer
        .from("customerAddresses")
        .update({ isDefault: true })
        .eq("id", previousDefault.id)
        .eq("userId", userId);

      if (restoreError) {
        console.error("Default address restoration failed:", restoreError);
      }
    }

    throw new Error("Your default address could not be changed");
  }

  return {
    success: true,
  };
}
