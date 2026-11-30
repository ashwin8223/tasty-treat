"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  CookingPot,
  LayoutDashboard,
  LogOut,
  Settings,
  Shapes,
  Table2,
  Users,
  Utensils,
} from "lucide-react";

const groups = [
  {
    label: "WORKSPACE",
    items: [
      { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
      { to: "/orders", label: "Orders", icon: ClipboardList },
      { to: "/reservations", label: "Reservations", icon: CalendarDays },
    ],
  },
  {
    label: "RESTAURANT",
    items: [
      { to: "/menu", label: "Menu", icon: Utensils },
      { to: "/categories", label: "Categories", icon: Shapes },
      { to: "/cuisines", label: "Cuisines", icon: CookingPot },
      { to: "/tables", label: "Tables", icon: Table2 },
    ],
  },
  {
    label: "PEOPLE & CONFIGURATION",
    items: [
      { to: "/customers", label: "Customers", icon: Users },
      { to: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onNavigate: () => void;
}

export function Sidebar({
  collapsed,
  onToggle,
  mobileOpen,
  onNavigate,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <>
      {mobileOpen && (
        <button
          className="fixed inset-0 z-[25] border-0 bg-black/40 lg:hidden"
          aria-label="Close navigation"
          onClick={onNavigate}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-[270px] flex-col border-r px-4 pb-4 pt-5 transition-all duration-200 lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"} ${collapsed ? "lg:w-[82px]" : "lg:w-[258px]"}`}
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div className="relative mb-6 flex h-11 items-center justify-between px-1">
          <img
            src="/tasty-treat-logo-placeholder.svg"
            alt="Tasty Treat"
            className={`h-auto max-h-11 object-contain object-left ${collapsed ? "lg:w-12" : "w-[178px]"}`}
          />
          <button
            className="absolute -right-3.5 top-1 hidden h-[35px] w-[35px] place-items-center rounded-full border lg:grid"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
            }}
            onClick={onToggle}
            aria-label="Toggle sidebar"
          >
            {collapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
          </button>
        </div>
        <div
          className={`mb-6 flex h-[58px] items-center gap-3 overflow-hidden rounded-xl border px-2 ${collapsed ? "lg:justify-center lg:px-0" : ""}`}
          style={{ borderColor: "var(--border)" }}
        >
          <span
            className="grid h-[34px] w-[34px] flex-none place-items-center rounded-[9px] font-extrabold"
            style={{ background: "var(--accent-soft)", color: "var(--accent)" }}
          >
            TT
          </span>
          <span
            className={`whitespace-nowrap font-bold ${collapsed ? "lg:hidden" : ""}`}
          >
            Tasty Treat
            <span
              className="mt-1 block text-[11px] font-normal"
              style={{ color: "var(--text-muted)" }}
            >
              Restaurant workspace
            </span>
          </span>
        </div>
        <nav className="flex-1 overflow-auto">
          {groups.map((group) => (
            <div className="mb-6" key={group.label}>
              <div
                className={`mb-2 px-2.5 text-[10px] font-bold tracking-[.09em] ${collapsed ? "lg:hidden" : ""}`}
                style={{ color: "var(--text-muted)" }}
              >
                {group.label}
              </div>
              {group.items.map(({ to, label, icon: Icon }) => {
                const isActive =
                  to === "/"
                    ? pathname === "/"
                    : pathname === to || pathname.startsWith(`${to}/`);
                return (
                  <Link
                    key={to}
                    href={to}
                    onClick={onNavigate}
                    className={`my-1 flex h-[41px] items-center gap-3 whitespace-nowrap rounded-lg px-3 font-medium transition-colors ${collapsed ? "lg:justify-center lg:px-0" : ""} ${isActive ? "font-bold" : ""}`}
                    style={{
                      background: isActive
                        ? "var(--accent-soft)"
                        : "transparent",
                      color: isActive
                        ? "var(--accent)"
                        : "var(--text-secondary)",
                    }}
                  >
                    <Icon size={18} strokeWidth={1.8} />
                    <span className={collapsed ? "lg:hidden" : ""}>
                      {label}
                    </span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="border-t pt-3" style={{ borderColor: "var(--border)" }}>
          <a
            className={`my-1 flex h-[41px] items-center gap-3 rounded-lg px-3 font-medium ${collapsed ? "lg:justify-center lg:px-0" : ""}`}
            style={{ color: "var(--text-secondary)" }}
            href="mailto:support@tastytreat.example"
          >
            <CircleHelp size={18} />
            <span className={collapsed ? "lg:hidden" : ""}>
              Help &amp; support
            </span>
          </a>
          <button
            className={`my-1 flex h-[41px] w-full items-center gap-3 rounded-lg border-0 bg-transparent px-3 text-left font-medium ${collapsed ? "lg:justify-center lg:px-0" : ""}`}
            style={{ color: "var(--text-secondary)" }}
            onClick={() => router.push("/login")}
          >
            <LogOut size={18} />
            <span className={collapsed ? "lg:hidden" : ""}>Sign out</span>
          </button>
          <div
            className={`px-2.5 pt-3 text-[10px] ${collapsed ? "lg:hidden" : ""}`}
            style={{ color: "var(--text-muted)" }}
          >
            Tasty Treat Admin
            <span className="mt-1 block">Starter preview · v0.1</span>
          </div>
        </div>
      </aside>
    </>
  );
}
