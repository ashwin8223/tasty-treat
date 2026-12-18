"use client";

import { useCallback, useState } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

import { DemoWelcomeGate } from "@/features/auth/components/DemoWelcomeGate";

type AppLayoutProps = {
  children: ReactNode;
};

type PageMeta = {
  title: string;
  subtitle: string;
};

const pageMeta: Record<string, PageMeta> = {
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
  "/reviews": {
    title: "Reviews",
    subtitle: "Monitor customer feedback and manage menu item reviews.",
  },
};

export function AppLayout({ children }: AppLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const meta = pageMeta[pathname];

  const toggleSidebar = useCallback(() => {
    setCollapsed((current) => !current);
  }, []);

  const closeMobileSidebar = useCallback(() => {
    setMobileOpen(false);
  }, []);

  const openMobileSidebar = useCallback(() => {
    setMobileOpen(true);
  }, []);

  if (!meta) return children;

  return (
    <div className="min-h-screen">
      <Sidebar
        collapsed={collapsed}
        onToggle={toggleSidebar}
        mobileOpen={mobileOpen}
        onNavigate={closeMobileSidebar}
      />

      <main
        className={`min-h-screen transition-all duration-200 ${
          collapsed ? "lg:ml-20.5" : "lg:ml-64.5"
        }`}
      >
        <Topbar
          title={meta.title}
          subtitle={meta.subtitle}
          onMenuClick={openMobileSidebar}
        />

        <div className="mx-auto max-w-[1600px] px-3.5 pb-8 pt-5 sm:px-5 lg:px-8.5 lg:pt-7">
          {children}
        </div>
      </main>

      <DemoWelcomeGate />
    </div>
  );
}
