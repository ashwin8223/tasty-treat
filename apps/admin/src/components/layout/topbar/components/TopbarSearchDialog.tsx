"use client";

import { useEffect, useMemo, useRef } from "react";
import { ArrowRight, Search, X } from "lucide-react";

import { useClickOutside } from "@/hooks/useClickOutside";

import type { NavigationItem } from "../utils/navigationItems";

type TopbarSearchDialogProps = {
  searchTerm: string;
  filteredItems: readonly NavigationItem[];
  onSearchTermChange: (value: string) => void;
  onClose: () => void;
  onNavigate: (path: string) => void;
};

export function TopbarSearchDialog({
  searchTerm,
  filteredItems,
  onSearchTermChange,
  onClose,
  onNavigate,
}: TopbarSearchDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const dialogRefs = useMemo(() => [dialogRef], []);

  useClickOutside(dialogRefs, onClose);

  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-3 pt-[15vh] backdrop-blur-[2px]">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="topbar-search-title"
        className="w-full max-w-xl overflow-hidden rounded-xl border shadow-(--shadow)"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div
          className="flex items-center gap-3 border-b px-4"
          style={{ borderColor: "var(--border)" }}
        >
          <Search
            size={19}
            style={{ color: "var(--text-muted)" }}
            aria-hidden="true"
          />

          <h2 id="topbar-search-title" className="sr-only">
            Search admin pages
          </h2>

          <input
            ref={searchInputRef}
            value={searchTerm}
            onChange={(event) => onSearchTermChange(event.target.value)}
            placeholder="Search pages..."
            className="h-14 min-w-0 flex-1 border-0 bg-transparent text-sm outline-none"
            style={{ color: "var(--text-primary)" }}
            aria-label="Search admin pages"
          />

          <button
            className="grid h-8 w-8 place-items-center rounded-lg"
            style={{ color: "var(--text-muted)" }}
            onClick={onClose}
            aria-label="Close search"
            type="button"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          <p
            className="px-3 py-2 text-[10px] font-bold tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            NAVIGATION
          </p>

          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <button
                key={item.path}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors hover:bg-(--accent-soft)"
                onClick={() => onNavigate(item.path)}
                type="button"
              >
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg"
                  style={{
                    background: "var(--accent-soft)",
                    color: "var(--accent)",
                  }}
                  aria-hidden="true"
                >
                  <Search size={16} />
                </span>

                <span className="min-w-0 flex-1">
                  <strong className="block text-xs font-semibold">
                    {item.label}
                  </strong>

                  <span
                    className="mt-1 block truncate text-[10px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.description}
                  </span>
                </span>

                <ArrowRight
                  size={15}
                  style={{ color: "var(--text-muted)" }}
                  aria-hidden="true"
                />
              </button>
            ))
          ) : (
            <div className="px-4 py-10 text-center">
              <Search
                size={24}
                className="mx-auto mb-3"
                style={{ color: "var(--text-muted)" }}
                aria-hidden="true"
              />

              <p className="m-0 text-sm font-semibold">No results found</p>

              <p
                className="mb-0 mt-1 text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                Try searching for another page.
              </p>
            </div>
          )}
        </div>

        <div
          className="flex items-center justify-between border-t px-4 py-3"
          style={{
            borderColor: "var(--border)",
            color: "var(--text-muted)",
          }}
        >
          <span className="text-[10px]">Select a page to navigate</span>

          <kbd
            className="rounded border px-2 py-1 text-[10px]"
            style={{ borderColor: "var(--border)" }}
          >
            ESC to close
          </kbd>
        </div>
      </div>
    </div>
  );
}
