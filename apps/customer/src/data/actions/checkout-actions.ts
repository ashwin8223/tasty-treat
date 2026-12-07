"use server";

import { randomUUID } from "crypto";

import { createClient as createSupabaseServerClient } from "../supabase-server";
import { supabase } from "../supabase";
import { getRestaurantSettings, validateOrderItems } from "../data-service";
import { saveCustomerAddressFromCheckout } from "./customer-address-actions";

// Types
type OrderData = {
  items: {
    id: number;
    quantity: number;
  }[];
};

type CheckoutDetails = {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  orderNotes: string;
  payment: "cod";
};

// Checkout validation
function validateCheckoutDetails(formData: FormData): CheckoutDetails {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();
  const orderNotes = String(formData.get("orderNotes") ?? "").trim();
  const payment = formData.get("payment");

  const latitudeValue = String(formData.get("latitude") ?? "").trim();
  const longitudeValue = String(formData.get("longitude") ?? "").trim();

  if (fullName.length < 2 || fullName.length > 100) {
    throw new Error("Please enter a valid full name");
  }

  const phoneDigits = phone.replace(/\D/g, "");

  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    throw new Error("Please enter a valid phone number");
  }

  if (!city || !address) {
    throw new Error("Please provide your delivery address");
  }

  if (payment !== "cod") {
    throw new Error("Cash on delivery is the only available payment method");
  }

  if (orderNotes.length > 500) {
    throw new Error("Order notes cannot exceed 500 characters");
  }

  const hasLatitude = latitudeValue !== "";
  const hasLongitude = longitudeValue !== "";

  if (hasLatitude !== hasLongitude) {
    throw new Error("Please select a valid delivery location");
  }

  let latitude: number | null = null;
  let longitude: number | null = null;

  if (hasLatitude && hasLongitude) {
    latitude = Number(latitudeValue);
    longitude = Number(longitudeValue);

    if (
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      throw new Error("Please select a valid delivery location");
    }
  }

  return {
    fullName,
    phone,
    city,
    address,
    latitude,
    longitude,
    orderNotes,
    payment: "cod",
  };
}

// Financial calculations
function roundToCents(amount: number) {
  return Math.round((amount + Number.EPSILON) * 100) / 100;
}

// Order creation
export async function createOrder(orderData: OrderData, formData: FormData) {
  if (!orderData || !Array.isArray(orderData.items)) {
    throw new Error("Invalid order data");
  }

  if (!(formData instanceof FormData)) {
    throw new Error("Invalid checkout details");
  }

  // Authenticate the customer.
  const supabaseServer = await createSupabaseServerClient();

  const {
    data: { user },
    error: authError,
  } = await supabaseServer.auth.getUser();

  if (authError || !user) {
    throw new Error("You must be logged in to place an order");
  }

  // Retrieve the customer's database record.
  const { data: customerRecord, error: customerLookupError } = await supabase
    .from("customers")
    .select("id")
    .eq("authUserId", user.id)
    .single();

  if (customerLookupError || !customerRecord) {
    console.error("Customer lookup failed:", customerLookupError);
    throw new Error("Your customer account could not be retrieved");
  }

  const checkoutDetails = validateCheckoutDetails(formData);
  const shouldSaveAddress = formData.get("saveAddress") === "true";

  // Validate cart items and retrieve authoritative menu prices.
  const validatedItems = await validateOrderItems(orderData.items);

  const subTotal = roundToCents(
    validatedItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    ),
  );

  // Retrieve restaurant pricing settings.
  const settings = await getRestaurantSettings();

  const { deliveryFee, minimumOrderAmount, taxRate } = settings;

  if (subTotal < minimumOrderAmount) {
    throw new Error(
      `Minimum order amount is $${minimumOrderAmount.toFixed(2)}`,
    );
  }

  // Calculate the final order amount.
  const tax = roundToCents(subTotal * taxRate);
  const discount = 0;
  const totalAmount = roundToCents(subTotal + deliveryFee + tax - discount);

  // Update the customer's profile.
  const { data: customer, error: customerError } = await supabase
    .from("customers")
    .update({
      fullName: checkoutDetails.fullName,
      phone: checkoutDetails.phone,
      address: checkoutDetails.address,
      city: checkoutDetails.city,
    })
    .eq("id", customerRecord.id)
    .select("id")
    .single();

  if (customerError || !customer) {
    console.error("Customer update failed:", customerError);
    throw new Error("Your customer details could not be saved");
  }

  // Create the order, retrying if its unique reference collides.
  const createOrderRecord = () => {
    const orderNumber = `TT-${randomUUID().slice(0, 8).toUpperCase()}`;

    return supabase
      .from("orders")
      .insert({
        orderNumber,
        customerId: customer.id,
        orderChannel: "Delivery",
        status: "pending",
        paymentMethod: checkoutDetails.payment,
        paymentStatus: "pending",
        subTotal,
        deliveryFee,
        tax,
        discount,
        totalAmount,
        deliveryAddress: `${checkoutDetails.address}, ${checkoutDetails.city}`,
        deliveryLatitude: checkoutDetails.latitude,
        deliveryLongitude: checkoutDetails.longitude,
        customerNotes: checkoutDetails.orderNotes || null,
      })
      .select("id, orderNumber")
      .single();
  };

  let orderResult = await createOrderRecord();

  for (
    let attempt = 1;
    orderResult.error?.code === "23505" && attempt < 3;
    attempt++
  ) {
    orderResult = await createOrderRecord();
  }

  if (orderResult.error || !orderResult.data) {
    console.error("Order creation failed:", orderResult.error);
    throw new Error("Your order could not be created");
  }

  const order = orderResult.data;

  // Create the associated order items.
  const orderItems = validatedItems.map((item) => ({
    orderId: order.id,
    menuItemId: item.id,
    quantity: item.quantity,
    unitPrice: item.price,
    totalPrice: roundToCents(item.price * item.quantity),
  }));

  const { error: orderItemsError } = await supabase
    .from("orderItems")
    .insert(orderItems);

  if (orderItemsError) {
    console.error("Order items creation failed:", orderItemsError);

    // Attempt to clean up the order and its associated items.
    const { error: itemCleanupError } = await supabase
      .from("orderItems")
      .delete()
      .eq("orderId", order.id);

    if (itemCleanupError) {
      console.error("Order items cleanup failed:", itemCleanupError);
    }

    const { error: orderCleanupError } = await supabase
      .from("orders")
      .delete()
      .eq("id", order.id);

    if (orderCleanupError) {
      console.error("Order cleanup failed:", orderCleanupError);
    }

    throw new Error("Your order items could not be saved");
  }

  // Save the delivery address only after the order and its items succeed.
  let addressSaveStatus:
    | "not_requested"
    | "saved"
    | "duplicate"
    | "limit_reached"
    | "failed" = "not_requested";

  if (shouldSaveAddress) {
    try {
      const addressResult = await saveCustomerAddressFromCheckout({
        label: "",
        address: checkoutDetails.address,
        city: checkoutDetails.city,
        latitude: checkoutDetails.latitude,
        longitude: checkoutDetails.longitude,
      });

      if (addressResult.saved) {
        addressSaveStatus = "saved";
      } else if (addressResult.reason === "duplicate") {
        addressSaveStatus = "duplicate";
      } else if (addressResult.reason === "limit_reached") {
        addressSaveStatus = "limit_reached";
      } else {
        addressSaveStatus = "failed";
      }
    } catch (error) {
      console.error(
        "Order was created, but saving the delivery address failed:",
        error,
      );

      addressSaveStatus = "failed";
    }
  }

  return {
    success: true,
    orderId: order.id,
    orderNumber: order.orderNumber,
    totalAmount,
    addressSaveStatus,
  };
}

// Cart pricing settings
export async function getCartPricingSettings() {
  return getRestaurantSettings();
}
