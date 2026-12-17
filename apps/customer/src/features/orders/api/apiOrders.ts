import "server-only";

import { createClient as createSupabaseServerClient } from "@/data/supabase-server";
import { getCustomerByAuthUserId } from "@/features/customers/api/apiCustomers";

export type OrderItemInput = {
  id: number;
  quantity: number;
};

export type ValidatedOrderItem = {
  id: number;
  quantity: number;
  price: number;
};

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
    console.error("Order item validation failed:", error);
    throw new Error("Order items could not be validated");
  }

  if (!data || data.length !== items.length) {
    throw new Error("One or more menu items no longer exist");
  }

  const menuItemsById = new Map(data.map((item) => [item.id, item]));

  return items.map((item) => {
    const menuItem = menuItemsById.get(item.id);

    if (!menuItem) {
      throw new Error("One or more menu items no longer exist");
    }

    if (menuItem.isAvailable !== true) {
      throw new Error("One or more items are currently unavailable");
    }

    const price = Number(menuItem.price);

    if (menuItem.price == null || !Number.isFinite(price) || price < 0) {
      throw new Error("One or more menu items have an invalid price");
    }

    return {
      id: menuItem.id,
      quantity: item.quantity,
      price,
    };
  });
}

export async function getCustomerOrders(authUserId: string) {
  const customer = await getCustomerByAuthUserId(authUserId);

  if (!customer) {
    throw new Error("Unable to retrieve your customer account.");
  }

  const supabaseServer = await createSupabaseServerClient();

  const { data: orders, error: ordersError } = await supabaseServer
    .from("orders")
    .select(
      "id, created_at, orderNumber, status, paymentMethod, paymentStatus, totalAmount",
    )
    .eq("customerId", customer.id)
    .order("created_at", { ascending: false });

  if (ordersError) {
    console.error("Customer orders retrieval failed:", ordersError);
    throw new Error("Unable to load your order history.");
  }

  if (!orders.length) {
    return [];
  }

  const { data: orderItems, error: itemsError } = await supabaseServer
    .from("orderItems")
    .select("id, orderId, menuItemId, quantity, unitPrice, totalPrice")
    .in(
      "orderId",
      orders.map((order) => order.id),
    );

  if (itemsError) {
    console.error("Order items retrieval failed:", itemsError);
    throw new Error("Unable to load your order items.");
  }

  const menuItemIds = [
    ...new Set(
      orderItems
        .map((item) => item.menuItemId)
        .filter((id): id is number => id !== null),
    ),
  ];

  const { data: menuItems, error: menuError } = menuItemIds.length
    ? await supabaseServer.from("menu").select("id, name").in("id", menuItemIds)
    : { data: [], error: null };

  if (menuError) {
    console.error("Menu item details retrieval failed:", menuError);
    throw new Error("Unable to load menu item details.");
  }

  const menuNames = new Map(
    (menuItems ?? []).map(({ id, name }) => [id, name]),
  );

  const itemsByOrder = new Map<number, typeof orderItems>();

  for (const item of orderItems) {
    const items = itemsByOrder.get(item.orderId) ?? [];

    items.push(item);
    itemsByOrder.set(item.orderId, items);
  }

  return orders.map((order) => ({
    ...order,
    items: (itemsByOrder.get(order.id) ?? []).map((item) => ({
      ...item,
      menuItemName:
        item.menuItemId === null
          ? "Menu item"
          : (menuNames.get(item.menuItemId) ?? "Menu item"),
    })),
  }));
}
