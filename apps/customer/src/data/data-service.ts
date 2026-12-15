import "server-only";
import { createClient as createSupabaseServerClient } from "./supabase-server";

// TYPES

export type MenuReviewSummary = {
  averageRating: number;
  reviewCount: number;
};

export type MenuItem = {
  id: number;
  name: string;
  price: number;
  ingredients: string | null;
  description: string | null;
  image: string | null;
  dietaryType: string;
  isFeatured: boolean;
  isAvailable: boolean;
  averageRating: number;
  reviewCount: number;
  categories: {
    name: string;
    cuisines: {
      name: string;
    };
  } | null;
};

type MenuItemRecord = Omit<MenuItem, "averageRating" | "reviewCount">;

export type OrderItemInput = {
  id: number;
  quantity: number;
};

export type ValidatedOrderItem = {
  id: number;
  quantity: number;
  price: number;
};

export type RestaurantSettings = {
  deliveryFee: number;
  minimumOrderAmount: number;
  taxRate: number;
};

export type ReservationSettings = {
  openingTime: string;
  closingTime: string;
  reservationDuration: number;
};

export type CustomerReservation = {
  id: number;
  reservationNumber: string | null;
  reservationDate: string | null;
  startTime: string | null;
  endTime: string | null;
  guestCount: number | null;
  reservationType: string | null;
  status: string | null;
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

// GET RESTAURANT SETTINGS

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

// GET RESERVATION SETTINGS

export async function getReservationSettings(): Promise<ReservationSettings> {
  const supabaseServer = await createSupabaseServerClient();

  const { data, error } = await supabaseServer
    .from("settings")
    .select("openingTime, closingTime, reservationDuration")
    .single();

  if (error || !data) {
    console.error("Reservation settings retrieval failed:", error);
    throw new Error("Reservation settings could not be retrieved");
  }

  const openingTime = data.openingTime;
  const closingTime = data.closingTime;
  const reservationDuration = Number(data.reservationDuration);

  const timePattern = /^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/;

  if (
    !openingTime ||
    !closingTime ||
    !timePattern.test(openingTime) ||
    !timePattern.test(closingTime) ||
    data.reservationDuration == null ||
    !Number.isInteger(reservationDuration) ||
    reservationDuration <= 0
  ) {
    throw new Error("Reservation settings contain invalid values");
  }

  return {
    openingTime,
    closingTime,
    reservationDuration,
  };
}

// GET MENU REVIEW SUMMARIES

async function getMenuReviewSummaries(
  menuItemIds: number[],
): Promise<Map<number, MenuReviewSummary>> {
  const summaries = new Map<number, MenuReviewSummary>();

  if (menuItemIds.length === 0) {
    return summaries;
  }

  const supabaseServer = await createSupabaseServerClient();

  const { data, error } = await supabaseServer
    .from("menuReviews")
    .select("menuItemId, rating")
    .eq("isVisible", true)
    .in("menuItemId", menuItemIds);

  if (error) {
    console.error("Menu review summaries retrieval failed:", error);
    throw new Error("Menu review summaries could not be retrieved");
  }

  const reviewAggregates = new Map<
    number,
    { totalRating: number; reviewCount: number }
  >();

  for (const review of data) {
    const existing = reviewAggregates.get(review.menuItemId);

    if (existing) {
      existing.totalRating += review.rating;
      existing.reviewCount += 1;
    } else {
      reviewAggregates.set(review.menuItemId, {
        totalRating: review.rating,
        reviewCount: 1,
      });
    }
  }

  for (const [menuItemId, aggregate] of reviewAggregates) {
    summaries.set(menuItemId, {
      averageRating: aggregate.totalRating / aggregate.reviewCount,
      reviewCount: aggregate.reviewCount,
    });
  }

  return summaries;
}

// ATTACH MENU REVIEW SUMMARIES

async function attachMenuReviewSummaries(
  menuItems: MenuItemRecord[],
): Promise<MenuItem[]> {
  const menuItemIds = menuItems.map((item) => item.id);
  const reviewSummaries = await getMenuReviewSummaries(menuItemIds);

  return menuItems.map((item) => ({
    ...item,
    averageRating: reviewSummaries.get(item.id)?.averageRating ?? 0,
    reviewCount: reviewSummaries.get(item.id)?.reviewCount ?? 0,
  }));
}

// GET MENU ITEMS

export async function getMenuItems(): Promise<MenuItem[]> {
  const supabaseServer = await createSupabaseServerClient();

  const { data, error } = await supabaseServer
    .from("menu")
    .select(
      `
      id,
      name,
      price,
      ingredients,
      description,
      image,
      dietaryType,
      isFeatured,
      isAvailable,
      categories (
        name,
        cuisines (
          name
        )
      )
    `,
    )
    .order("name");

  if (error) {
    console.error("Menu items retrieval failed:", error);
    throw new Error("Menu items could not be loaded");
  }

  return attachMenuReviewSummaries(data as unknown as MenuItemRecord[]);
}

// GET FEATURED MENU ITEMS

export async function getFeaturedMenuItems(): Promise<MenuItem[]> {
  const supabaseServer = await createSupabaseServerClient();

  const { data, error } = await supabaseServer
    .from("menu")
    .select(
      `
      id,
      name,
      price,
      ingredients,
      description,
      image,
      dietaryType,
      isFeatured,
      isAvailable,
      categories (
        name,
        cuisines (
          name
        )
      )
      `,
    )
    .eq("isFeatured", true)
    .order("name")
    .limit(4);

  if (error) {
    console.error("Featured menu items retrieval failed:", error);
    throw new Error("Featured menu items could not be loaded");
  }

  return attachMenuReviewSummaries(data as unknown as MenuItemRecord[]);
}

// VALIDATE ORDER ITEMS

export async function validateOrderItems(
  items: OrderItemInput[],
): Promise<ValidatedOrderItem[]> {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Your cart is empty");
  }

  if (items.length > 10) {
    throw new Error("Your cart can contain up to 10 different items");
  }

  if (
    !items.every(
      (item) =>
        item !== null &&
        typeof item === "object" &&
        Number.isInteger(item.id) &&
        item.id > 0 &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        item.quantity <= 10,
    )
  ) {
    throw new Error("Invalid order items or maximum quantity exceeded");
  }

  const itemIds = items.map((item) => item.id);

  if (new Set(itemIds).size !== itemIds.length) {
    throw new Error("Duplicate menu items detected");
  }

  const supabaseServer = await createSupabaseServerClient();

  const { data, error } = await supabaseServer
    .from("menu")
    .select("id, price, isAvailable")
    .in("id", itemIds);

  if (error) {
    console.error(error);
    throw new Error("Order items could not be validated");
  }

  if (!data || data.length !== items.length) {
    throw new Error("One or more menu items no longer exist");
  }

  const menuItems = data as {
    id: number;
    price: number | null;
    isAvailable: boolean | null;
  }[];

  const menuItemsById = new Map(menuItems.map((item) => [item.id, item]));

  return items.map((item) => {
    const menuItem = menuItemsById.get(item.id);

    if (!menuItem) {
      throw new Error("One or more menu items no longer exist");
    }

    if (menuItem.isAvailable !== true) {
      throw new Error("One or more items are currently unavailable");
    }

    if (
      typeof menuItem.price !== "number" ||
      !Number.isFinite(menuItem.price) ||
      menuItem.price < 0
    ) {
      throw new Error("One or more menu items have an invalid price");
    }

    return {
      id: menuItem.id,
      quantity: item.quantity,
      price: menuItem.price,
    };
  });
}

// GET CUSTOMER BY SUPABASE AUTH USER ID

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

// GET CUSTOMER RESERVATIONS

export async function getCustomerReservations(
  customerId: number,
): Promise<CustomerReservation[]> {
  const supabaseServer = await createSupabaseServerClient();

  const { data, error } = await supabaseServer
    .from("reservations")
    .select(
      `
      id,
      reservationNumber,
      reservationDate,
      startTime,
      endTime,
      guestCount,
      reservationType,
      status
      `,
    )
    .eq("customerId", customerId)
    .order("reservationDate", { ascending: false })
    .order("startTime", { ascending: false });

  if (error) {
    console.error(error);
    throw new Error("Reservation history could not be retrieved");
  }

  return data as CustomerReservation[];
}

// GET CUSTOMER ADDRESSES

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
    console.error(error);
    throw new Error("Saved addresses could not be retrieved");
  }

  return data as CustomerAddress[];
}
