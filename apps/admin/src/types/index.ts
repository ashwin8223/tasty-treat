export type ThemePreference = "system" | "light" | "dark";

export type OrderStatus =
  | "Completed"
  | "Preparing"
  | "On the way"
  | "Pending"
  | "Cancelled";

export interface Order {
  id: string;
  customer: string;
  date: string;
  amount: number;
  status: OrderStatus;
  method: string;
}
