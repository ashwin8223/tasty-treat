import type { OrderStatus } from "@/features/orders/types";

export type RevenuePeriod = 7 | 30 | 90;

export type DashboardStats = {
  revenue: number;
  revenueChange: string;
  revenuePositive: boolean;
  orders: number;
  ordersChange: string;
  ordersPositive: boolean;
  reservations: number;
  reservationsChange: string;
  reservationsPositive: boolean;
  customers: number;
  customersChange: string;
  customersPositive: boolean;
};

export type RevenuePoint = {
  day: string;
  revenue: number;
};

export type OrderChannel = {
  name: string;
  value: number;
  color: string;
};

export type DashboardRecentOrder = {
  id: string;
  customer: string;
  date: string;
  amount: number;
  status: OrderStatus;
  method: string;
};

export type TopMenuItem = {
  name: string;
  category: string;
  sold: number;
  revenue: number;
  share: number;
};

export type DashboardData = {
  stats: DashboardStats;
  orderMix: OrderChannel[];
  recentOrders: DashboardRecentOrder[];
  topItems: TopMenuItem[];
};
