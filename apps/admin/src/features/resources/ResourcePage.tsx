"use client";

import { Plus, Search, SlidersHorizontal } from "lucide-react";

interface ResourcePageProps {
  section: string;
}
const descriptions: Record<string, string> = {
  Orders:
    "Review incoming orders, update preparation progress and manage fulfilment.",
  Reservations: "Review bookings, guest counts and table assignments.",
  Menu: "Create and maintain the dishes and drinks available to customers.",
  Categories: "Group menu items into clear customer-facing categories.",
  Cuisines: "Maintain the cuisine labels used across your menu.",
  Tables: "Manage table numbers, seating capacity and dining areas.",
  Customers: "Review customer profiles and their order history.",
  Settings: "Manage restaurant hours, fees and operational preferences.",
};

export function ResourcePage({ section }: ResourcePageProps) {
  const isSettings = section === "Settings";
  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2
            className="m-0 text-[17px] font-bold sm:text-xl"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            {section} management
          </h2>
          <p
            className="mb-0 mt-1.5 max-w-[620px] text-[11px] sm:text-[13px]"
            style={{ color: "var(--text-secondary)" }}
          >
            {descriptions[section]}
          </p>
        </div>
        {!isSettings && (
          <button
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg px-2.5 py-2.5 text-[11px] font-bold text-white sm:px-3.5 sm:text-xs"
            style={{ background: "var(--accent)" }}
          >
            <Plus size={17} />
            <span className="hidden sm:inline">
              Add {section === "Menu" ? "item" : section.slice(0, -1)}
            </span>
          </button>
        )}
      </div>
      {!isSettings && (
        <div className="mt-5 flex gap-2">
          <div
            className="flex h-10 flex-1 items-center gap-2 rounded-lg border px-3"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text-muted)",
            }}
          >
            <Search size={17} />
            <input
              className="w-full bg-transparent text-xs outline-none"
              style={{ color: "var(--text-primary)" }}
              placeholder={`Search ${section.toLowerCase()}...`}
            />
          </div>
          <button
            className="inline-flex items-center gap-2 rounded-lg border px-3 text-xs font-semibold"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
            }}
          >
            <SlidersHorizontal size={16} /> Filters
          </button>
        </div>
      )}
      <section
        className="mt-5 flex min-h-[330px] flex-col items-center justify-center rounded-xl border px-5 py-8 text-center shadow-[var(--shadow)]"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div
          className="mb-4 grid h-12 w-12 place-items-center rounded-xl text-lg font-bold"
          style={{ background: "var(--accent-soft)", color: "var(--accent)" }}
        >
          {section.slice(0, 1)}
        </div>
        <h3 className="m-0 text-base font-bold">{section} workspace</h3>
        <p
          className="mt-2 max-w-lg text-xs leading-6"
          style={{ color: "var(--text-secondary)" }}
        >
          This is the starter screen for {section.toLowerCase()}. We'll
          implement its real data table, forms, filters and actions in the
          relevant development sprint.
        </p>
        <span
          className="mt-3 rounded-full px-3 py-1.5 text-[10px] font-semibold"
          style={{
            background: "var(--surface-soft)",
            color: "var(--text-muted)",
          }}
        >
          UI placeholder · Not connected to database
        </span>
      </section>
    </div>
  );
}
