import { createClient } from "@/data/supabase-client";
import { getCurrentUserRole } from "@/data/apiAuth";
import type {
  Customer,
  CustomerOrder,
  CustomerReservation,
  CustomersResult,
} from "./types";

const PAGE_SIZE = 1000;

async function getAllPages<T>(
  fetchPage: (
    from: number,
    to: number,
  ) => PromiseLike<{
    data: T[] | null;
    error: { message: string } | null;
  }>,
): Promise<T[]> {
  const results: T[] = [];

  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await fetchPage(from, from + PAGE_SIZE - 1);

    if (error) {
      throw new Error(error.message);
    }

    const page = data ?? [];

    results.push(...page);

    if (page.length < PAGE_SIZE) {
      break;
    }
  }

  return results;
}

export async function getCustomers(): Promise<CustomersResult> {
  const role = await getCurrentUserRole();

  if (!role) {
    throw new Error("Please sign in again.");
  }

  if (role === "demo_admin") {
    return { access: "restricted", customers: [] };
  }

  if (role !== "admin") {
    throw new Error("You do not have permission to access customers.");
  }

  const supabase = createClient();

  const [customerRows, orderRows, reservationRows] = await Promise.all([
    getAllPages((from, to) =>
      supabase
        .from("customers")
        .select(
          "id, created_at, fullName, email, phone, address, city, rating, comment, authUserId",
        )
        .order("created_at", { ascending: false })
        .order("id", { ascending: true })
        .range(from, to),
    ),

    getAllPages((from, to) =>
      supabase
        .from("orders")
        .select(
          "id, customerId, orderNumber, created_at, status, paymentStatus, totalAmount",
        )
        .order("created_at", { ascending: false })
        .order("id", { ascending: true })
        .range(from, to),
    ),

    getAllPages((from, to) =>
      supabase
        .from("reservations")
        .select(
          "id, customerId, reservationNumber, reservationDate, startTime, guestCount, status, reservationType",
        )
        .order("reservationDate", { ascending: false })
        .order("id", { ascending: true })
        .range(from, to),
    ),
  ]);

  const ordersByCustomer = orderRows.reduce((groups, row) => {
    if (row.customerId === null) return groups;

    const order: CustomerOrder = {
      id: row.id,
      orderNumber: row.orderNumber,
      createdAt: row.created_at,
      status: row.status,
      paymentStatus: row.paymentStatus,
      totalAmount: row.totalAmount,
    };

    const customerOrders = groups.get(row.customerId) ?? [];
    groups.set(row.customerId, [...customerOrders, order]);

    return groups;
  }, new Map<number, CustomerOrder[]>());

  const reservationsByCustomer = reservationRows.reduce((groups, row) => {
    if (row.customerId === null) return groups;

    const reservation: CustomerReservation = {
      id: row.id,
      reservationNumber: row.reservationNumber,
      reservationDate: row.reservationDate,
      startTime: row.startTime,
      guestCount: row.guestCount,
      status: row.status,
      reservationType: row.reservationType,
    };

    const customerReservations = groups.get(row.customerId) ?? [];
    groups.set(row.customerId, [...customerReservations, reservation]);

    return groups;
  }, new Map<number, CustomerReservation[]>());

  const customers: Customer[] = customerRows.map((row) => {
    const orders = ordersByCustomer.get(row.id) ?? [];
    const reservations = reservationsByCustomer.get(row.id) ?? [];

    const totalSpent = orders.reduce((total, order) => {
      const isPaid = order.paymentStatus?.toLowerCase() === "paid";
      const isCancelled = order.status?.toLowerCase() === "cancelled";

      return isPaid && !isCancelled
        ? total + (Number(order.totalAmount) || 0)
        : total;
    }, 0);

    return {
      id: row.id,
      createdAt: row.created_at,
      fullName: row.fullName,
      email: row.email,
      phone: row.phone,
      address: row.address,
      city: row.city,
      rating: row.rating,
      comment: row.comment,
      authUserId: row.authUserId,
      orders,
      reservations,
      orderCount: orders.length,
      reservationCount: reservations.length,
      totalSpent,
      lastOrderAt: orders[0]?.createdAt ?? null,
    };
  });

  return {
    access: "full",
    customers,
  };
}
