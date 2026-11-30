import type { Order } from "../types";

export const revenueData = [
  { day: "Mon", revenue: 18400, orders: 42 },
  { day: "Tue", revenue: 22100, orders: 51 },
  { day: "Wed", revenue: 19800, orders: 47 },
  { day: "Thu", revenue: 26400, orders: 62 },
  { day: "Fri", revenue: 31200, orders: 75 },
  { day: "Sat", revenue: 38600, orders: 91 },
  { day: "Sun", revenue: 34200, orders: 83 },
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
    revenue: 11160,
    share: 88,
  },
  {
    name: "Truffle Parmesan Fries",
    category: "Sides",
    sold: 196,
    revenue: 5880,
    share: 70,
  },
  {
    name: "Margherita Pizza",
    category: "Pizza",
    sold: 174,
    revenue: 10440,
    share: 62,
  },
  {
    name: "Iced Caramel Latte",
    category: "Beverages",
    sold: 152,
    revenue: 6080,
    share: 54,
  },
];

export const recentOrders: Order[] = [
  {
    id: "#TT-2084",
    customer: "Olivia Rhye",
    date: "Today, 11:42 AM",
    amount: 1240,
    status: "Preparing",
    method: "Dine in",
  },
  {
    id: "#TT-2083",
    customer: "Phoenix Baker",
    date: "Today, 11:35 AM",
    amount: 860,
    status: "Completed",
    method: "Delivery",
  },
  {
    id: "#TT-2082",
    customer: "Lana Steiner",
    date: "Today, 11:18 AM",
    amount: 1540,
    status: "On the way",
    method: "Delivery",
  },
  {
    id: "#TT-2081",
    customer: "Demi Wilkinson",
    date: "Today, 10:56 AM",
    amount: 620,
    status: "Pending",
    method: "Pickup",
  },
  {
    id: "#TT-2080",
    customer: "Candice Wu",
    date: "Today, 10:41 AM",
    amount: 980,
    status: "Completed",
    method: "Dine in",
  },
];

export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
