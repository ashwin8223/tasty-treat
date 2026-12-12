export type NavigationItem = {
  label: string;
  description: string;
  path: string;
};

export const navigationItems = [
  {
    label: "Dashboard",
    description: "Overview and restaurant performance",
    path: "/",
  },
  {
    label: "Orders",
    description: "Manage customer orders",
    path: "/orders",
  },
  {
    label: "Reservations",
    description: "Manage table reservations",
    path: "/reservations",
  },
  {
    label: "Menu",
    description: "Manage menu items",
    path: "/menu",
  },
  {
    label: "Categories",
    description: "Manage menu categories",
    path: "/categories",
  },
  {
    label: "Cuisines",
    description: "Manage cuisines",
    path: "/cuisines",
  },
  {
    label: "Tables",
    description: "Manage restaurant tables",
    path: "/tables",
  },
  {
    label: "Customers",
    description: "View customer information",
    path: "/customers",
  },
  {
    label: "Settings",
    description: "Restaurant configuration",
    path: "/settings",
  },
] as const satisfies readonly NavigationItem[];
