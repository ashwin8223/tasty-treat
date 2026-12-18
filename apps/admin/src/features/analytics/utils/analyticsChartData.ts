import type {
  AnalyticsPeriod,
  CategoryRevenueData,
  CustomerFeedbackData,
  HourlyOrderData,
  OrderChannelData,
  OrderStatusData,
  RatingDistributionPoint,
  ReservationActivityData,
  RevenuePerformancePoint,
  TopRatedDishData,
  TopSellingItemData,
} from "../types";
import type {
  AnalyticsOrderItemRow,
  AnalyticsOrderRow,
  AnalyticsReservationRow,
  AnalyticsReviewRow,
} from "./analyticsDataTypes";
import {
  getBucketKey,
  getTimeBuckets,
  type DateRange,
} from "./analyticsDateUtils";

const channelOptions: Omit<OrderChannelData, "value">[] = [
  { name: "Dine in", color: "#e8794a" },
  { name: "Delivery", color: "#6687df" },
  { name: "Pickup", color: "#35a783" },
  { name: "Not specified", color: "#9ca3af" },
];

const channelColors = new Map(
  channelOptions.map(({ name, color }) => [name, color]),
);

const historicalStatusOptions = new Map<
  string,
  Pick<OrderStatusData, "status" | "color">
>([
  ["delivered", { status: "Delivered", color: "#269b73" }],
  ["cancelled", { status: "Cancelled", color: "#d66c6c" }],
  ["rejected", { status: "Rejected", color: "#d66c6c" }],
]);

type EligibleAnalyticsOrderItem = AnalyticsOrderItemRow & {
  menuItemId: number;
  menu: NonNullable<AnalyticsOrderItemRow["menu"]>;
};

type GroupedDishReviews = {
  name: string;
  totalRating: number;
  reviewCount: number;
};

function isNotCancelled(status: string | null): boolean {
  return status?.trim().toLowerCase() !== "cancelled";
}

function isEligibleOrderItem(
  item: AnalyticsOrderItemRow,
): item is EligibleAnalyticsOrderItem {
  return (
    item.menu !== null &&
    item.menuItemId !== null &&
    isNotCancelled(item.orders.status)
  );
}

export function getRevenuePerformance(
  orders: AnalyticsOrderRow[],
  range: DateRange,
  period: AnalyticsPeriod,
): RevenuePerformancePoint[] {
  const buckets = getTimeBuckets(range, period);

  const groupedOrders = orders
    .filter((order) => isNotCancelled(order.status))
    .reduce((groups, order) => {
      const key = getBucketKey(new Date(order.created_at), range, period);

      const existing = groups.get(key) ?? {
        revenue: 0,
        orders: 0,
      };

      groups.set(key, {
        revenue: existing.revenue + (Number(order.totalAmount) || 0),
        orders: existing.orders + 1,
      });

      return groups;
    }, new Map<string, { revenue: number; orders: number }>());

  return buckets.map((bucket) => ({
    label: bucket.label,
    revenue: groupedOrders.get(bucket.key)?.revenue ?? 0,
    orders: groupedOrders.get(bucket.key)?.orders ?? 0,
  }));
}

export function getOrderChannels(
  orders: AnalyticsOrderRow[],
): OrderChannelData[] {
  const counts = orders
    .filter((order) => isNotCancelled(order.status))
    .reduce((groups, order) => {
      const channel = channelColors.has(order.orderChannel ?? "")
        ? order.orderChannel!
        : "Not specified";

      groups.set(channel, (groups.get(channel) ?? 0) + 1);

      return groups;
    }, new Map<string, number>());

  const total = [...counts.values()].reduce((sum, count) => sum + count, 0);

  return channelOptions.map((channel) => ({
    ...channel,
    value: total
      ? Number((((counts.get(channel.name) ?? 0) / total) * 100).toFixed(1))
      : 0,
  }));
}

export function getOrderStatuses(
  orders: AnalyticsOrderRow[],
): OrderStatusData[] {
  const counts = orders.reduce((groups, order) => {
    const option = historicalStatusOptions.get(
      order.status?.trim().toLowerCase() ?? "",
    );

    if (!option) {
      return groups;
    }

    const existing = groups.get(option.status);

    groups.set(option.status, {
      ...option,
      count: (existing?.count ?? 0) + 1,
    });

    return groups;
  }, new Map<string, OrderStatusData>());

  return [...counts.values()].sort((a, b) => b.count - a.count);
}

export function getCategoryRevenue(
  items: AnalyticsOrderItemRow[],
): CategoryRevenueData[] {
  const categories = items
    .filter(isEligibleOrderItem)
    .reduce((groups, item) => {
      const category = item.menu.categories?.name ?? "Uncategorized";

      groups.set(
        category,
        (groups.get(category) ?? 0) + (Number(item.totalPrice) || 0),
      );

      return groups;
    }, new Map<string, number>());

  return [...categories.entries()]
    .map(([category, revenue]) => ({ category, revenue }))
    .sort((a, b) => b.revenue - a.revenue);
}

export function getTopSellingItems(
  items: AnalyticsOrderItemRow[],
): TopSellingItemData[] {
  const menuItems = items.filter(isEligibleOrderItem).reduce((groups, item) => {
    const existing = groups.get(item.menuItemId);

    groups.set(item.menuItemId, {
      name: item.menu.name ?? "Unnamed item",
      sold: (existing?.sold ?? 0) + (Number(item.quantity) || 0),
      revenue: (existing?.revenue ?? 0) + (Number(item.totalPrice) || 0),
    });

    return groups;
  }, new Map<number, TopSellingItemData>());

  return [...menuItems.values()].sort((a, b) => b.sold - a.sold).slice(0, 5);
}

export function getReservationActivity(
  reservations: AnalyticsReservationRow[],
  range: DateRange,
  period: AnalyticsPeriod,
): ReservationActivityData[] {
  const buckets = getTimeBuckets(range, period);

  const counts = reservations.reduce((groups, reservation) => {
    const key = getBucketKey(new Date(reservation.created_at), range, period);

    groups.set(key, (groups.get(key) ?? 0) + 1);

    return groups;
  }, new Map<string, number>());

  return buckets.map((bucket) => ({
    day: bucket.label,
    reservations: counts.get(bucket.key) ?? 0,
  }));
}

export function getPeakOrderingHours(
  orders: AnalyticsOrderRow[],
): HourlyOrderData[] {
  const counts = orders
    .filter((order) => isNotCancelled(order.status))
    .reduce((groups, order) => {
      const hour = new Date(order.created_at).getHours();

      groups.set(hour, (groups.get(hour) ?? 0) + 1);

      return groups;
    }, new Map<number, number>());

  return Array.from({ length: 24 }, (_, hour) => ({
    hour: new Date(2000, 0, 1, hour).toLocaleTimeString("en-US", {
      hour: "numeric",
      hour12: true,
    }),
    orders: counts.get(hour) ?? 0,
  }));
}

export function getCustomerFeedback(
  reviews: AnalyticsReviewRow[],
): CustomerFeedbackData {
  const totalReviews = reviews.length;

  const averageRating = totalReviews
    ? Number(
        (
          reviews.reduce((total, review) => total + review.rating, 0) /
          totalReviews
        ).toFixed(1),
      )
    : 0;

  const ratingCounts = reviews.reduce((groups, review) => {
    groups.set(review.rating, (groups.get(review.rating) ?? 0) + 1);

    return groups;
  }, new Map<number, number>());

  const ratingDistribution: RatingDistributionPoint[] = (
    [5, 4, 3, 2, 1] as const
  ).map((rating) => {
    const count = ratingCounts.get(rating) ?? 0;

    return {
      rating,
      count,
      percentage: totalReviews
        ? Number(((count / totalReviews) * 100).toFixed(1))
        : 0,
    };
  });

  const groupedDishReviews = reviews.reduce((groups, review) => {
    const existing = groups.get(review.menuItemId);

    groups.set(review.menuItemId, {
      name: review.menu?.name ?? "Unnamed item",
      totalRating: (existing?.totalRating ?? 0) + review.rating,
      reviewCount: (existing?.reviewCount ?? 0) + 1,
    });

    return groups;
  }, new Map<number, GroupedDishReviews>());

  const topRatedDishes: TopRatedDishData[] = [...groupedDishReviews.values()]
    .filter((dish) => dish.reviewCount >= 5)
    .map((dish) => ({
      name: dish.name,
      averageRating: Number((dish.totalRating / dish.reviewCount).toFixed(1)),
      reviewCount: dish.reviewCount,
    }))
    .sort(
      (a, b) =>
        b.averageRating - a.averageRating || b.reviewCount - a.reviewCount,
    )
    .slice(0, 5);

  return {
    averageRating,
    totalReviews,
    ratingDistribution,
    topRatedDishes,
  };
}
