"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Command, Search, X } from "lucide-react";
import { navigationItems } from "./navigationItems";

export function TopbarSearch() {
  const router = useRouter();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return navigationItems;

    return navigationItems.filter(
      (item) =>
        item.label.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query),
    );
  }, [searchTerm]);

  function openSearch() {
    setSearchTerm("");
    setSearchOpen(true);
  }

  function closeSearch() {
    setSearchOpen(false);
    setSearchTerm("");
  }

  function navigateTo(path: string) {
    closeSearch();
    router.push(path);
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      }

      if (event.key === "Escape") {
        closeSearch();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  return (
    <>
      <button
        className="flex h-9 w-9 items-center justify-center gap-2 rounded-lg border px-2.5 sm:w-47.5 sm:justify-start"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
          color: "var(--text-muted)",
        }}
        onClick={openSearch}
        aria-label="Search navigation"
        type="button"
      >
        <Search size={17} />

        <span className="hidden flex-1 text-left text-xs sm:inline">
          Search
        </span>

        <kbd
          className="hidden items-center gap-1 rounded border px-1 py-0.5 text-[10px] sm:inline-flex"
          style={{ borderColor: "var(--border)" }}
        >
          <Command size={10} />K
        </kbd>
      </button>

      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-3 pt-[15vh] backdrop-blur-[2px]"
          onClick={closeSearch}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-xl border shadow-(--shadow)"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div
              className="flex items-center gap-3 border-b px-4"
              style={{ borderColor: "var(--border)" }}
            >
              <Search size={19} style={{ color: "var(--text-muted)" }} />

              <input
                ref={searchInputRef}
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search pages..."
                className="h-14 min-w-0 flex-1 border-0 bg-transparent text-sm outline-none"
                style={{ color: "var(--text-primary)" }}
                aria-label="Search admin pages"
              />

              <button
                className="grid h-8 w-8 place-items-center rounded-lg"
                style={{ color: "var(--text-muted)" }}
                onClick={closeSearch}
                aria-label="Close search"
                type="button"
              >
                <X size={18} />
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
                    onClick={() => navigateTo(item.path)}
                    type="button"
                  >
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-lg"
                      style={{
                        background: "var(--accent-soft)",
                        color: "var(--accent)",
                      }}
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
                    />
                  </button>
                ))
              ) : (
                <div className="px-4 py-10 text-center">
                  <Search
                    size={24}
                    className="mx-auto mb-3"
                    style={{ color: "var(--text-muted)" }}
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
      )}
    </>
  );
}
