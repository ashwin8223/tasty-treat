import type { OrderStatus } from "@/features/orders/types";

export const DAY_IN_MS = 24 * 60 * 60 * 1000;
const PAGE_SIZE = 1000;

export async function getAllPages<T>(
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

export function throwIfQueryError(error: { message: string } | null): void {
  if (error) {
    throw new Error(error.message);
  }
}

export function isNotCancelled(status: string | null): boolean {
  return status?.toLowerCase() !== "cancelled";
}

export function getChange(
  current: number,
  previous: number,
): { change: string; positive: boolean } {
  if (previous === 0) {
    return {
      change: current === 0 ? "0%" : "New",
      positive: current > 0,
    };
  }

  const percentage = ((current - previous) / previous) * 100;

  return {
    change: `${Math.abs(percentage).toFixed(1)}%`,
    positive: percentage >= 0,
  };
}

export function mapOrderStatus(status: string | null): OrderStatus {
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

export function getDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
