export type AnalyticsPeriod = "7d" | "30d" | "90d" | "12m";

export type AnalyticsMetric = {
  value: number;
  change: string;
  positive: boolean;
};

export type AnalyticsMetrics = {
  revenue: AnalyticsMetric;
  orders: AnalyticsMetric;
  averageOrderValue: AnalyticsMetric;
  returningCustomers: AnalyticsMetric;
};

export type RevenuePerformancePoint = {
  label: string;
  revenue: number;
  orders: number;
};

export type OrderChannelData = {
  name: string;
  value: number;
  color: string;
};

export type OrderStatusData = {
  status: string;
  count: number;
  color: string;
};

export type CategoryRevenueData = {
  category: string;
  revenue: number;
};

export type TopSellingItemData = {
  name: string;
  sold: number;
  revenue: number;
};

export type ReservationActivityData = {
  day: string;
  reservations: number;
};

export type HourlyOrderData = {
  hour: string;
  orders: number;
};

export type RatingDistributionPoint = {
  rating: 1 | 2 | 3 | 4 | 5;
  count: number;
  percentage: number;
};

export type TopRatedDishData = {
  name: string;
  averageRating: number;
  reviewCount: number;
};

export type CustomerFeedbackData = {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: RatingDistributionPoint[];
  topRatedDishes: TopRatedDishData[];
};

export type AnalyticsData = {
  metrics: AnalyticsMetrics;
  revenuePerformance: RevenuePerformancePoint[];
  orderChannels: OrderChannelData[];
  orderStatuses: OrderStatusData[];
  categoryRevenue: CategoryRevenueData[];
  topSellingItems: TopSellingItemData[];
  reservationActivity: ReservationActivityData[];
  peakOrderingHours: HourlyOrderData[];
  customerFeedback: CustomerFeedbackData;
};
