export interface CustomerOrder {
  id: number;
  orderNumber: string | null;
  createdAt: string;
  status: string | null;
  paymentStatus: string | null;
  totalAmount: number | null;
}

export interface CustomerReservation {
  id: number;
  reservationNumber: string | null;
  reservationDate: string | null;
  startTime: string | null;
  guestCount: number | null;
  status: string | null;
  reservationType: string | null;
}

export interface Customer {
  id: number;
  createdAt: string;
  fullName: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  rating: number | null;
  comment: string | null;
  authUserId: string | null;
  orders: CustomerOrder[];
  reservations: CustomerReservation[];
  orderCount: number;
  reservationCount: number;
  totalSpent: number;
  lastOrderAt: string | null;
}

export type CustomersResult =
  | {
      access: "full";
      customers: Customer[];
    }
  | {
      access: "restricted";
      customers: [];
    };
