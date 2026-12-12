export type NotificationType = "order" | "reservation";

export type Notification = {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  createdAt: string;
  path: string;
  isRead: boolean;
};

export type OrderRow = {
  id: number;
  orderNumber: string | null;
  totalAmount: number | null;
  created_at: string;
};

export type ReservationRow = {
  id: number;
  reservationNumber: string | null;
  guestCount: number | null;
  created_at: string;
};
