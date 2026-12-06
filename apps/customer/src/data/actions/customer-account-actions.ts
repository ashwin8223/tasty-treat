"use server";

import { supabase } from "../supabase";
import { createClient as createSupabaseServerClient } from "../supabase-server";

const RECENT_AUTHENTICATION_WINDOW_SECONDS = 10 * 60;

export async function deleteCustomerAccount() {
  const supabaseServer = await createSupabaseServerClient();

  // 1. Verify the authenticated user.
  const {
    data: { user },
    error: authError,
  } = await supabaseServer.auth.getUser();

  if (authError || !user) {
    throw new Error("You must be signed in to delete your account.");
  }

  // 2. Verify the JWT and retrieve its claims.
  const { data: claimsData, error: claimsError } =
    await supabaseServer.auth.getClaims();

  const claims = claimsData?.claims;

  if (claimsError || !claims) {
    throw new Error("Unable to verify your session. Please sign in again.");
  }

  // 3. Retrieve authentication method timestamps from the AMR claim.
  const amr = (claims as unknown as Record<string, unknown>).amr;

  if (!Array.isArray(amr)) {
    throw new Error(
      "Unable to verify your authentication method. Please sign in again.",
    );
  }

  const authenticationTimestamps = amr
    .filter(
      (entry): entry is { method: string; timestamp: number } =>
        typeof entry === "object" &&
        entry !== null &&
        "method" in entry &&
        typeof entry.method === "string" &&
        "timestamp" in entry &&
        typeof entry.timestamp === "number" &&
        Number.isFinite(entry.timestamp),
    )
    .map((entry) => entry.timestamp);

  if (authenticationTimestamps.length === 0) {
    throw new Error(
      "Unable to verify your recent authentication. Please sign in again.",
    );
  }

  // Use the most recent authentication method timestamp.
  const latestAuthenticationTime = Math.max(...authenticationTimestamps);

  const authenticationAge =
    Math.floor(Date.now() / 1000) - latestAuthenticationTime;

  if (
    authenticationAge < 0 ||
    authenticationAge > RECENT_AUTHENTICATION_WINDOW_SECONDS
  ) {
    throw new Error(
      "For security, please sign out and sign in again before deleting your account.",
    );
  }

  // 4. Retrieve the customer's record using the authenticated client.
  const { data: customer, error: customerError } = await supabaseServer
    .from("customers")
    .select("id")
    .eq("authUserId", user.id)
    .maybeSingle();

  if (customerError) {
    console.error("Customer lookup failed:", customerError);
    throw new Error("Unable to retrieve your customer account.");
  }

  // 5. Delete saved addresses using the authenticated client.
  const { error: addressesError } = await supabaseServer
    .from("customerAddresses")
    .delete()
    .eq("userId", user.id);

  if (addressesError) {
    console.error("Saved address deletion failed:", addressesError);
    throw new Error("Unable to remove your saved addresses.");
  }

  if (customer) {
    // 6. Anonymize historical orders using the service-role client.
    // Preserve order totals, payment details and order items.
    const { error: ordersError } = await supabase
      .from("orders")
      .update({
        deliveryAddress: "Address removed",
        deliveryLatitude: null,
        deliveryLongitude: null,
        customerNotes: null,
        orderNotes: null,
      })
      .eq("customerId", customer.id);

    if (ordersError) {
      console.error("Order anonymization failed:", ordersError);
      throw new Error(
        "Unable to anonymize your order information. Your account has not been deleted. Please try again.",
      );
    }

    // 7. Anonymize the customer profile using the service-role client.
    // Preserve the customer row for historical relationships.
    const { data: updatedCustomer, error: profileError } = await supabase
      .from("customers")
      .update({
        fullName: "Deleted Customer",
        email: null,
        phone: null,
        address: null,
        city: null,
        rating: null,
        comment: null,
        authUserId: null,
      })
      .eq("id", customer.id)
      .eq("authUserId", user.id)
      .select("id")
      .maybeSingle();

    if (profileError || !updatedCustomer) {
      console.error("Customer anonymization failed:", profileError);
      throw new Error(
        "Unable to anonymize your customer profile. Your authentication account has not been deleted. Please try again.",
      );
    }
  }

  // 8. Permanently delete the Supabase Auth identity.
  // The Auth Admin API requires the service-role client.
  const { error: deleteAuthError } = await supabase.auth.admin.deleteUser(
    user.id,
  );

  if (deleteAuthError) {
    console.error("Auth account deletion failed:", deleteAuthError);
    throw new Error(
      "Your customer information has been anonymized, but your authentication account could not be deleted. Please try again or contact support.",
    );
  }

  return { success: true };
}
