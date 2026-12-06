import { createClient } from "../../data/supabase-client";
import type {
  Customer,
  CustomerOrder,
  CustomerReservation,
  CustomersResult,
} from "./types";

export async function getCustomers(): Promise<CustomersResult> {
  const supabase = createClient();

  // Verify authentication and role.
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("Please sign in again.");
  }

  const { data: roleData, error: roleError } = await supabase
    .from("userRoles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (roleError) throw new Error(roleError.message);

  if (roleData?.role === "demo_admin") {
    return { access: "restricted", customers: [] };
  }

  if (roleData?.role !== "admin") {
    throw new Error("You do not have permission to access customers.");
  }

  // Fetch all required data simultaneously.
  const [customerResult, orderResult, reservationResult] = await Promise.all([
    supabase
      .from("customers")
      .select(
        "id, created_at, fullName, email, phone, address, city, rating, comment, authUserId",
      )
      .order("created_at", { ascending: false })
      .range(0, 4999),

    supabase
      .from("orders")
      .select(
        "id, customerId, orderNumber, created_at, status, paymentStatus, totalAmount",
      )
      .order("created_at", { ascending: false })
      .range(0, 4999),

    supabase
      .from("reservations")
      .select(
        "id, customerId, reservationNumber, reservationDate, startTime, guestCount, status, reservationType",
      )
      .order("reservationDate", { ascending: false })
      .range(0, 4999),
  ]);

  if (customerResult.error) throw new Error(customerResult.error.message);
  if (orderResult.error) throw new Error(orderResult.error.message);
  if (reservationResult.error) {
    throw new Error(reservationResult.error.message);
  }

  // Group orders by customer.
  const ordersByCustomer = (orderResult.data ?? []).reduce((groups, row) => {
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

  // Group reservations by customer.
  const reservationsByCustomer = (reservationResult.data ?? []).reduce(
    (groups, row) => {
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
    },
    new Map<number, CustomerReservation[]>(),
  );

  // Build customer profiles and calculate spending.
  const customers: Customer[] = (customerResult.data ?? []).map((row) => {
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
