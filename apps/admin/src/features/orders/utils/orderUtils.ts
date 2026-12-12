import type { OrderStatus } from "../types";

export const statusOptions = [
  "All",
  "Pending",
  "Confirmed",
  "Preparing",
  "On the way",
  "Completed",
  "Cancelled",
  "Unknown",
] as const;

export const editableStatusOptions = [
  "Pending",
  "Confirmed",
  "Preparing",
  "On the way",
  "Completed",
  "Cancelled",
] as const;

export const pageSizeOptions = [10, 25, 50] as const;

export type StatusFilter = (typeof statusOptions)[number];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function matchesOrderStatus(
  orderStatus: OrderStatus,
  filter: StatusFilter,
): boolean {
  return filter === "All" || orderStatus === filter;
}
