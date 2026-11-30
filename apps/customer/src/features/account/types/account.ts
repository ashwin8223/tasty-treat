import type { LucideIcon } from "lucide-react";

export type AccountSection =
  | "overview"
  | "orders"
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
