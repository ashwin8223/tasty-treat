import { createClient } from "../../data/supabase-client";
import type { Order, OrderItem, OrderStatus } from "./types";

const supabase = createClient();

interface OrderItemRow {
  id: number;
  menuItemId: number | null;
  quantity: number | null;
  unitPrice: number | null;
  totalPrice: number | null;
  menu: {
    name: string | null;
  } | null;
}

interface OrderRow {
  id: number;
  created_at: string;
  orderNumber: string | null;
  customerId: number | null;
  status: string | null;
  paymentMethod: string | null;
  paymentStatus: string | null;
  totalAmount: number | null;
  customers: {
    fullName: string;
  } | null;
  orderItems: OrderItemRow[] | null;
}

export type UpdatableOrderStatus = Exclude<OrderStatus, "Unknown">;

const ORDER_COLUMNS = `
  id,
  created_at,
  orderNumber,
  customerId,
  status,
  paymentMethod,
  paymentStatus,
  totalAmount,
  customers!orders_customerId_fkey (
    fullName
  ),
  orderItems!orderItems_orderId_fkey (
    id,
    menuItemId,
    quantity,
    unitPrice,
    totalPrice,
    menu!orderItems_menuItemId_fkey (
      name
    )
  )
`;

function mapOrderStatus(status: string | null): OrderStatus {
  switch (status?.toLowerCase()) {
    case "pending":
      return "Pending";
    case "confirmed":
      return "Confirmed";
    case "preparing":
      return "Preparing";
    case "out-for-delivery":
      return "On the way";
    case "delivered":
      return "Completed";
    case "cancelled":
      return "Cancelled";
    default:
      return "Unknown";
  }
}

function mapPaymentMethod(method: string | null): string {
  switch (method?.toLowerCase()) {
    case "cod":
      return "Cash on delivery";
    default:
      return method ?? "Not specified";
  }
}

function mapOrderItem(item: OrderItemRow): OrderItem {
  return {
    id: item.id,
    menuItemId: item.menuItemId,
    name: item.menu?.name ?? "Unavailable menu item",
    quantity: item.quantity,
    unitPrice: item.unitPrice,
    totalPrice: item.totalPrice,
  };
}

function mapOrder(row: OrderRow): Order {
  return {
    id: row.orderNumber ?? `#${row.id}`,
    databaseId: row.id,
    customerId: row.customerId,
    customer:
      row.customers?.fullName ??
      (row.customerId !== null ? `Customer #${row.customerId}` : "Guest"),
    date: new Date(row.created_at).toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    }),
    amount: row.totalAmount ?? 0,
    status: mapOrderStatus(row.status),
    method: mapPaymentMethod(row.paymentMethod),
    paymentStatus: row.paymentStatus ?? "unknown",
    items: (row.orderItems ?? []).map(mapOrderItem),
  };
}

export async function getOrders(): Promise<Order[]> {
  const { data, error } = await supabase
    .from("orders")
    .select(ORDER_COLUMNS)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as unknown as OrderRow[]).map(mapOrder);
}

const databaseStatusMap: Record<UpdatableOrderStatus, string> = {
  Pending: "pending",
  Confirmed: "confirmed",
  Preparing: "preparing",
  "On the way": "out-for-delivery",
  Completed: "delivered",
  Cancelled: "cancelled",
};

export async function updateOrderStatus({
  orderId,
  status,
}: {
  orderId: number;
  status: UpdatableOrderStatus;
}): Promise<void> {
  const { error } = await supabase
    .from("orders")
    .update({
      status: databaseStatusMap[status],
    })
    .eq("id", orderId);

  if (error) {
    throw new Error(error.message);
  }
}
