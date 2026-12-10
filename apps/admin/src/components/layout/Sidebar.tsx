"use client";

import { SidebarBrand } from "./sidebar/SidebarBrand";
import { SidebarFooter } from "./sidebar/SidebarFooter";
import { SidebarNavigation } from "./sidebar/SidebarNavigation";

type SidebarProps = {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onNavigate: () => void;
};

export function Sidebar({
  collapsed,
  onToggle,
  mobileOpen,
  onNavigate,
}: SidebarProps) {
  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-25 border-0 bg-black/40 lg:hidden"
          aria-label="Close navigation"
          onClick={onNavigate}
        />
      )}

      <aside
        aria-label="Admin sidebar"
        className={`fixed inset-y-0 left-0 z-30 flex w-67.5 flex-col border-r px-4 pb-4 pt-5 transition-all duration-200 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } ${collapsed ? "lg:w-20.5" : "lg:w-64.5"}`}
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <SidebarBrand collapsed={collapsed} onToggle={onToggle} />

        <SidebarNavigation collapsed={collapsed} onNavigate={onNavigate} />

        <SidebarFooter collapsed={collapsed} />
      </aside>
    </>
  );
}
