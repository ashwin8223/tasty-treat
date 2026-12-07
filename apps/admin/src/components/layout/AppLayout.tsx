"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

const pageMeta: Record<string, { title: string; subtitle: string }> = {
  "/": {
    title: "Dashboard",
    subtitle: "Here's what's happening at your restaurant today.",
  },
  "/analytics": {
    title: "Analytics",
    subtitle: "Understand your restaurant's performance and trends.",
  },
  "/orders": {
    title: "Orders",
    subtitle: "Track and manage incoming restaurant orders.",
  },
  "/reservations": {
    title: "Reservations",
    subtitle: "Manage bookings and table availability.",
  },
  "/menu": {
    title: "Menu",
    subtitle: "Manage your restaurant's menu and availability.",
  },
  "/categories": {
    title: "Categories",
    subtitle: "Organize menu items into categories.",
  },
  "/cuisines": {
    title: "Cuisines",
    subtitle: "Manage the cuisine types offered by your restaurant.",
  },
  "/tables": {
    title: "Tables",
    subtitle: "Manage dining areas, tables and seating capacity.",
  },
  "/customers": {
    title: "Customers",
    subtitle: "View customer profiles and engagement.",
  },
  "/settings": {
    title: "Settings",
    subtitle: "Configure your restaurant workspace.",
  },
  "/contact-messages": {
    title: "Contact Messages",
    subtitle: "Review and manage customer enquiries.",
  },
};

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const meta = pageMeta[pathname];

  // Authentication and unknown routes don't use the Admin workspace shell.
  if (!meta) return children;

  return (
    <div className="min-h-screen">
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((value) => !value)}
        mobileOpen={mobileOpen}
        onNavigate={() => setMobileOpen(false)}
      />

      <main
        className={`min-h-screen transition-all duration-200 ${
          collapsed ? "lg:ml-20.5" : "lg:ml-64.5"
        }`}
      >
        <Topbar
          title={meta.title}
          subtitle={meta.subtitle}
          onMenuClick={() => setMobileOpen(true)}
        />

        <div className="mx-auto max-w-[1600px] px-3.5 pb-8 pt-5 sm:px-5 lg:px-8.5 lg:pt-7">
          {children}
        </div>
      </main>
    </div>
  );
}
