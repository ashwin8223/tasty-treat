"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  ChartNoAxesCombined,
  ClipboardList,
  CookingPot,
  LayoutDashboard,
  Mail,
  Settings,
  Shapes,
  Star,
  Table2,
  Users,
  Utensils,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type SidebarItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

type SidebarGroup = {
  label: string;
  items: SidebarItem[];
};

type SidebarNavigationProps = {
  collapsed: boolean;
  onNavigate: () => void;
};

const navigationGroups: SidebarGroup[] = [
  {
    label: "WORKSPACE",
    items: [
      { href: "/", label: "Dashboard", icon: LayoutDashboard },
      { href: "/analytics", label: "Analytics", icon: ChartNoAxesCombined },
      { href: "/orders", label: "Orders", icon: ClipboardList },
      { href: "/reservations", label: "Reservations", icon: CalendarDays },
    ],
  },
  {
    label: "RESTAURANT",
    items: [
      { href: "/menu", label: "Menu", icon: Utensils },
      { href: "/categories", label: "Categories", icon: Shapes },
      { href: "/cuisines", label: "Cuisines", icon: CookingPot },
      { href: "/tables", label: "Tables", icon: Table2 },
    ],
  },
  {
    label: "PEOPLE & CONFIGURATION",
    items: [
      { href: "/customers", label: "Customers", icon: Users },
      { href: "/reviews", label: "Reviews", icon: Star },
      {
        href: "/contact-messages",
        label: "Contact Messages",
        icon: Mail,
      },
      { href: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SidebarNavigation({
  collapsed,
  onNavigate,
}: SidebarNavigationProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="flex-1 overflow-auto">
      {navigationGroups.map((group) => (
        <div className="mb-6" key={group.label}>
          <div
            className={`mb-2 px-2.5 text-[10px] font-bold tracking-[.09em] ${
              collapsed ? "lg:hidden" : ""
            }`}
            style={{ color: "var(--text-muted)" }}
          >
            {group.label}
          </div>

          {group.items.map(({ href, label, icon: Icon }) => {
            const isActive = isRouteActive(pathname, href);

            return (
              <Link
                key={href}
                href={href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                title={collapsed ? label : undefined}
                className={`my-1 flex h-10.25 items-center gap-3 whitespace-nowrap rounded-lg px-3 font-medium transition-colors ${
                  collapsed ? "lg:justify-center lg:px-0" : ""
                } ${isActive ? "font-bold" : ""}`}
                style={{
                  background: isActive ? "var(--accent-soft)" : "transparent",
                  color: isActive ? "var(--accent)" : "var(--text-secondary)",
                }}
              >
                <Icon size={18} strokeWidth={1.8} aria-hidden="true" />

                <span className={collapsed ? "lg:hidden" : ""}>{label}</span>
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
