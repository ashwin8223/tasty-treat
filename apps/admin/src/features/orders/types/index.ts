export type OrderStatus =
  | "Completed"
  | "Preparing"
  | "On the way"
  | "Pending"
  | "Confirmed"
  | "Cancelled"
  | "Unknown";

export type OrderItem = {
  id: number;
  menuItemId: number | null;
  name: string;
  quantity: number | null;
  unitPrice: number | null;
  totalPrice: number | null;
};

export type Order = {
  id: string;
  databaseId: number;
  customerId: number | null;
  customer: string;
  date: string;
  amount: number;
  status: OrderStatus;
  method: string;
  paymentStatus: string;
  items: OrderItem[];
};

export type UpdatableOrderStatus = Exclude<OrderStatus, "Unknown">;
