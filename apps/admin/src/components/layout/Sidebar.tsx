"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  ChartNoAxesCombined,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  CookingPot,
  LayoutDashboard,
  LogOut,
  Loader2,
  Mail,
  Settings,
  Shapes,
  Table2,
  Users,
  Utensils,
} from "lucide-react";
import Image from "next/image";

import { useLogout } from "../../features/auth/useLogout";

const groups = [
  {
    label: "WORKSPACE",
    items: [
      { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
      { to: "/analytics", label: "Analytics", icon: ChartNoAxesCombined },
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
      { to: "/contact-messages", label: "Contact Messages", icon: Mail },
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

  const { logout, isPending } = useLogout();

  return (
    <>
      {mobileOpen && (
        <button
          className="fixed inset-0 z-25 border-0 bg-black/40 lg:hidden"
          aria-label="Close navigation"
          onClick={onNavigate}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-67.5 flex-col border-r px-4 pb-4 pt-5 transition-all duration-200 lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"} ${collapsed ? "lg:w-20.5" : "lg:w-64.5"}`}
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div className="relative mb-6 flex h-11 items-center justify-between px-1">
          <Image
            src="/logo.png"
            alt="Tasty Treat"
            width={178}
            height={44}
            className={`h-auto max-h-11 object-contain object-left ${collapsed ? "lg:w-12" : "w-44.5"}`}
          />

          <button
            className="absolute -right-3.5 top-1 hidden h-8.75 w-8.75 place-items-center rounded-full border lg:grid"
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
          className={`mb-6 flex h-14.5 items-center gap-3 overflow-hidden rounded-xl border px-2 ${collapsed ? "lg:justify-center lg:px-0" : ""}`}
          style={{ borderColor: "var(--border)" }}
        >
          <span
            className="grid h-8.5 w-8.5 flex-none place-items-center rounded-[9px] font-extrabold"
            style={{
              background: "var(--accent-soft)",
              color: "var(--accent)",
            }}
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
                    className={`my-1 flex h-10.25 items-center gap-3 whitespace-nowrap rounded-lg px-3 font-medium transition-colors ${collapsed ? "lg:justify-center lg:px-0" : ""} ${isActive ? "font-bold" : ""}`}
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
            className={`my-1 flex h-10.25 items-center gap-3 rounded-lg px-3 font-medium ${collapsed ? "lg:justify-center lg:px-0" : ""}`}
            style={{ color: "var(--text-secondary)" }}
            href="mailto:support@tastytreat.example"
          >
            <CircleHelp size={18} />

            <span className={collapsed ? "lg:hidden" : ""}>
              Help &amp; support
            </span>
          </a>

          <button
            className={`my-1 flex h-10.25 w-full items-center gap-3 rounded-lg border-0 bg-transparent px-3 text-left font-medium transition-colors hover:bg-(--accent-soft) disabled:cursor-not-allowed disabled:opacity-60 ${collapsed ? "lg:justify-center lg:px-0" : ""}`}
            style={{ color: "var(--text-secondary)" }}
            onClick={() => logout()}
            disabled={isPending}
            type="button"
          >
            {isPending ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <LogOut size={18} />
            )}

            <span className={collapsed ? "lg:hidden" : ""}>
              {isPending ? "Signing out..." : "Sign out"}
            </span>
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
