export type ReservationStatus =
  | "Pending"
  | "Confirmed"
  | "Rejected"
  | "Cancelled"
  | "Completed"
  | "Unknown";

export type UpdatableReservationStatus = Exclude<ReservationStatus, "Unknown">;

export interface Reservation {
  id: string;
  databaseId: number;
  customerId: number | null;
  guest: string;
  date: string;
  startTime: string;
  endTime: string;
  party: number | null;
  table: string;
  tableIds: number[];
  location: string;
  occasion: string;
  reservationType: string;
  status: ReservationStatus;
}
