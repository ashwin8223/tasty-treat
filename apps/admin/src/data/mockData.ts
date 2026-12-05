import type { OrderStatus } from "@/features/orders/types";

interface MockOrder {
  id: string;
  customer: string;
  date: string;
  amount: number;
  status: OrderStatus;
  method: string;
}

export const revenueData = [
  { day: "Mon", revenue: 220, orders: 42 },
  { day: "Tue", revenue: 265, orders: 51 },
  { day: "Wed", revenue: 237, orders: 47 },
  { day: "Thu", revenue: 316, orders: 62 },
  { day: "Fri", revenue: 374, orders: 75 },
  { day: "Sat", revenue: 462, orders: 91 },
  { day: "Sun", revenue: 410, orders: 83 },
];

export const orderMixData = [
  { name: "Dine in", value: 38, color: "#e8794a" },
  { name: "Delivery", value: 42, color: "#6479d8" },
  { name: "Pickup", value: 20, color: "#37a78b" },
];

export const topItems = [
  {
    name: "Classic Smash Burger",
    category: "Burgers",
    sold: 248,
    revenue: 134,
    share: 88,
  },
  {
    name: "Truffle Parmesan Fries",
    category: "Sides",
    sold: 196,
    revenue: 70,
    share: 70,
  },
  {
    name: "Margherita Pizza",
    category: "Pizza",
    sold: 174,
    revenue: 125,
    share: 62,
  },
  {
    name: "Iced Caramel Latte",
    category: "Beverages",
    sold: 152,
    revenue: 73,
    share: 54,
  },
];

export const recentOrders: MockOrder[] = [
  {
    id: "#TT-2084",
    customer: "Olivia Rhye",
    date: "Today, 11:42 AM",
    amount: 15,
    status: "Preparing",
    method: "Dine in",
  },
  {
    id: "#TT-2083",
    customer: "Phoenix Baker",
    date: "Today, 11:35 AM",
    amount: 10,
    status: "Completed",
    method: "Delivery",
  },
  {
    id: "#TT-2082",
    customer: "Lana Steiner",
    date: "Today, 11:18 AM",
    amount: 18,
    status: "On the way",
    method: "Delivery",
  },
  {
    id: "#TT-2081",
    customer: "Demi Wilkinson",
    date: "Today, 10:56 AM",
    amount: 7,
    status: "Pending",
    method: "Pickup",
  },
  {
    id: "#TT-2080",
    customer: "Candice Wu",
    date: "Today, 10:41 AM",
    amount: 12,
    status: "Completed",
    method: "Dine in",
  },
];

export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
