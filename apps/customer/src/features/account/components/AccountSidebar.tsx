"use client";

import Link from "next/link";
import { ArrowRight, ChevronRight, CircleHelp } from "lucide-react";

import { accountNavigation } from "../account-navigation";
import type { AccountSection } from "../types/account";

type AccountSidebarProps = {
  activeSection: AccountSection;
  onSectionChange: (section: AccountSection) => void;
};

export default function AccountSidebar({
  activeSection,
  onSectionChange,
}: AccountSidebarProps) {
  return (
    <aside className="rounded-2xl border border-(--border) bg-(--surface) p-3 lg:sticky lg:top-28">
      <div className="hidden px-3 pb-3 pt-2 lg:block">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-(--muted)">
          Account menu
        </p>
      </div>

      <nav
        aria-label="Account navigation"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1"
      >
        {accountNavigation.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSectionChange(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={`group flex min-w-0 items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                isActive
                  ? "bg-(--surface-2) text-(--foreground) ring-1 ring-[rgba(232,117,50,0.28)]"
                  : "text-(--muted) hover:bg-(--surface-2) hover:text-(--foreground)"
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  isActive
                    ? "bg-[rgba(232,117,50,0.14)] text-(--accent)"
                    : "bg-(--surface-2) text-(--muted) group-hover:text-(--accent)"
                }`}
              >
                <Icon size={17} strokeWidth={1.9} />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold sm:text-sm">
                  {item.label}
                </span>

                <span className="mt-1 hidden truncate text-[11px] text-(--muted) lg:block">
                  {item.description}
                </span>
              </span>

              <ChevronRight
                size={15}
                className={`hidden shrink-0 lg:block ${
                  isActive ? "text-(--accent)" : "opacity-0"
                }`}
              />
            </button>
          );
        })}
      </nav>

      <div className="mt-3 hidden border-t border-(--border) px-3 pt-4 lg:block">
        <div className="flex items-start gap-2.5">
          <CircleHelp size={16} className="mt-0.5 shrink-0 text-(--accent)" />

          <div>
            <p className="text-xs font-semibold text-(--foreground)">
              Need a hand?
            </p>

            <p className="mt-1 text-[11px] leading-5 text-(--muted)">
              Get in touch if you need help with your account or an order.
            </p>

            <Link
              href="/contact"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-(--accent) hover:underline"
            >
              Contact us <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
