"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Command, Search } from "lucide-react";

import { useEscapeKey } from "@/hooks/useEscapeKey";

import { navigationItems } from "../utils/navigationItems";
import { TopbarSearchDialog } from "./TopbarSearchDialog";

export function TopbarSearch() {
  const router = useRouter();
  const triggerRef = useRef<HTMLButtonElement>(null);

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

  const closeSearch = useCallback(() => {
    setSearchOpen(false);
    setSearchTerm("");
  }, []);

  const handleEscape = useCallback(() => {
    closeSearch();
    triggerRef.current?.focus();
  }, [closeSearch]);

  useEscapeKey(handleEscape, searchOpen);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchTerm("");
        setSearchOpen(true);
      }
    }

    window.addEventListener("keydown", handleShortcut);

    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const navigateTo = useCallback(
    (path: string) => {
      closeSearch();
      router.push(path);
    },
    [closeSearch, router],
  );

  return (
    <>
      <button
        ref={triggerRef}
        className="flex h-9 w-9 items-center justify-center gap-2 rounded-lg border px-2.5 sm:w-47.5 sm:justify-start"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
          color: "var(--text-muted)",
        }}
        onClick={() => {
          setSearchTerm("");
          setSearchOpen(true);
        }}
        aria-label="Search navigation"
        aria-expanded={searchOpen}
        aria-haspopup="dialog"
        type="button"
      >
        <Search size={17} aria-hidden="true" />

        <span className="hidden flex-1 text-left text-xs sm:inline">
          Search
        </span>

        <kbd
          className="hidden items-center gap-1 rounded border px-1 py-0.5 text-[10px] sm:inline-flex"
          style={{ borderColor: "var(--border)" }}
          aria-hidden="true"
        >
          <Command size={10} />K
        </kbd>
      </button>

      {searchOpen && (
        <TopbarSearchDialog
          searchTerm={searchTerm}
          filteredItems={filteredItems}
          onSearchTermChange={setSearchTerm}
          onClose={closeSearch}
          onNavigate={navigateTo}
        />
      )}
    </>
  );
}
