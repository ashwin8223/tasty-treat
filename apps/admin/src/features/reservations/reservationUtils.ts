export const pageSizeOptions = [10, 25, 50];

export const reservationStatusOptions = [
  "All",
  "Confirmed",
  "Pending",
  "Rejected",
  "Completed",
  "Cancelled",
] as const;

export type ReservationStatusFilter = (typeof reservationStatusOptions)[number];
