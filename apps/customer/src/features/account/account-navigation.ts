import {
  LayoutDashboard,
  PackageCheck,
  CalendarDays,
  MapPin,
  UserRound,
  ShieldCheck,
  Settings,
} from "lucide-react";

import type { AccountNavigationItem } from "./types/account";

export const accountNavigation: AccountNavigationItem[] = [
  {
    id: "overview",
    label: "Overview",
    description: "Your account at a glance",
    icon: LayoutDashboard,
  },
  {
    id: "orders",
    label: "My orders",
    description: "Your order history",
    icon: PackageCheck,
  },
  {
    id: "reservations",
    label: "My reservations",
    description: "View your table reservations",
    icon: CalendarDays,
  },
  {
    id: "addresses",
    label: "Saved addresses",
    description: "Manage up to 3 addresses",
    icon: MapPin,
  },
  {
    id: "profile",
    label: "Personal details",
    description: "Your contact information",
    icon: UserRound,
  },
  {
    id: "security",
    label: "Security",
    description: "Password and sign-in",
    icon: ShieldCheck,
  },
  {
    id: "settings",
    label: "Account settings",
    description: "Preferences and account actions",
    icon: Settings,
  },
];
