"use server";

import { createClient as createSupabaseServerClient } from "../supabase-server";

type CustomerProfileInput = {
  fullName: string;
  phone: string;
};

function validateCustomerProfile(data: CustomerProfileInput) {
  const fullName = String(data.fullName ?? "").trim();
  const phone = String(data.phone ?? "").trim();

  if (fullName.length < 2 || fullName.length > 100) {
    throw new Error("Name must be between 2 and 100 characters");
  }

  if (!/^[\p{L}\p{M}][\p{L}\p{M}\s.'-]*$/u.test(fullName)) {
    throw new Error("Please enter a valid name");
  }

  if (phone.length > 20) {
    throw new Error("Phone number cannot exceed 20 characters");
  }

  if (phone) {
    const digits = phone.replace(/\D/g, "");

    if (
      digits.length < 7 ||
      digits.length > 15 ||
      !/^[+]?[\d\s().-]+$/.test(phone)
    ) {
      throw new Error("Please enter a valid phone number");
    }
  }

  return {
    fullName,
    phone: phone || null,
  };
}

export async function updateCustomerProfile(data: CustomerProfileInput) {
  const supabaseServer = await createSupabaseServerClient();

  // Authenticate the customer.
  const {
    data: { user },
    error: authError,
  } = await supabaseServer.auth.getUser();

  if (authError || !user) {
    throw new Error("You must be logged in to update your profile");
  }

  const profileData = validateCustomerProfile(data);

  // Update only the authenticated customer's profile.
  const { data: updatedCustomer, error } = await supabaseServer
    .from("customers")
    .update(profileData)
    .eq("authUserId", user.id)
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("Customer profile update failed:", error);
    throw new Error("Your profile could not be updated");
  }

  if (!updatedCustomer) {
    throw new Error("Customer profile not found");
  }

  return {
    success: true,
  };
}
