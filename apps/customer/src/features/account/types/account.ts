import type { LucideIcon } from "lucide-react";

export type AccountSection =
  | "overview"
  | "orders"
  | "reservations"
  | "addresses"
  | "profile"
  | "security"
  | "settings";

export type AccountNavigationItem = {
  id: AccountSection;
  label: string;
  description: string;
  icon: LucideIcon;
};

export type AccountReservation = {
  id: number;
  reservationNumber: string | null;
  reservationDate: string | null;
  startTime: string | null;
  endTime: string | null;
  guestCount: number | null;
  reservationType: string | null;
  status: string | null;
};
