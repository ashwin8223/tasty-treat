"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { formatCurrency } from "@/lib/utils/formatCurrency";

import { useDashboard } from "../useDashboard";

export function TopItems() {
  const { data, isLoading, isError, refetch } = useDashboard();

  const topItems = data?.topItems ?? [];

  return (
    <section
      className="rounded-xl border p-4 shadow-(--shadow) sm:p-5"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2
            className="m-0 text-sm font-bold"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            Popular menu items
          </h2>

          <p
            className="mb-0 mt-1 text-[11px]"
            style={{ color: "var(--text-muted)" }}
          >
            Best performers this week
          </p>
        </div>

        <Link
          className="inline-flex items-center gap-1 text-[11px] font-bold"
          style={{ color: "var(--accent)" }}
          href="/menu"
        >
          Manage menu
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>

      {isLoading ? (
        <div
          role="status"
          aria-live="polite"
          className="flex h-40 items-center justify-center text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          Loading popular items...
        </div>
      ) : isError ? (
        <div
          role="alert"
          className="flex h-40 flex-col items-center justify-center gap-2"
        >
          <p className="m-0 text-xs" style={{ color: "var(--text-secondary)" }}>
            Unable to load popular items.
          </p>

          <button
            type="button"
            className="text-xs font-bold"
            style={{ color: "var(--accent)" }}
            onClick={() => refetch()}
          >
            Try again
          </button>
        </div>
      ) : topItems.length === 0 ? (
        <div
          className="flex h-40 items-center justify-center text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          No menu item sales found this week.
        </div>
      ) : (
        <div className="mt-3">
          {topItems.map((item, index) => (
            <div
              className="flex items-center gap-2.5 border-b py-3 last:border-0"
              style={{ borderColor: "var(--border-subtle)" }}
              key={item.name}
            >
              <span
                className="w-4.75 text-[11px] font-bold"
                style={{
                  color: "var(--text-muted)",
                  fontFamily: "Manrope, sans-serif",
                }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0 flex-1">
                <strong className="block overflow-hidden text-ellipsis whitespace-nowrap text-[11px]">
                  {item.name}
                </strong>

                <span
                  className="mt-1 block text-[9px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {item.category} · {item.sold} sold
                </span>

                <div
                  className="mt-2 h-1 overflow-hidden rounded-full"
                  style={{ background: "var(--surface-soft)" }}
                  role="progressbar"
                  aria-label={`${item.name} sales comparison`}
                  aria-valuenow={item.share}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <i
                    aria-hidden="true"
                    className="block h-full rounded-full"
                    style={{
                      width: `${item.share}%`,
                      background: "var(--accent)",
                    }}
                  />
                </div>
              </div>

              <strong className="text-[11px]">
                {formatCurrency(item.revenue)}
              </strong>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
