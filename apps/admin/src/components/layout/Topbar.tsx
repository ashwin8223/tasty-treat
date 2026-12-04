"use client";

import {
  ArrowRight,
  Bell,
  ChevronDown,
  Command,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  UserCircle,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { useTheme } from "../providers/ThemeContext";
import { useCurrentUser } from "../../features/auth/useCurrentUser";
import { useLogout } from "../../features/auth/useLogout";

interface TopbarProps {
  onMenuClick: () => void;
  title: string;
  subtitle: string;
}

const navigationItems = [
  {
    label: "Dashboard",
    description: "Overview and restaurant performance",
    path: "/",
  },
  {
    label: "Orders",
    description: "Manage customer orders",
    path: "/orders",
  },
  {
    label: "Reservations",
    description: "Manage table reservations",
    path: "/reservations",
  },
  {
    label: "Menu",
    description: "Manage menu items",
    path: "/menu",
  },
  {
    label: "Categories",
    description: "Manage menu categories",
    path: "/categories",
  },
  {
    label: "Cuisines",
    description: "Manage cuisines",
    path: "/cuisines",
  },
  {
    label: "Tables",
    description: "Manage restaurant tables",
    path: "/tables",
  },
  {
    label: "Customers",
    description: "View customer information",
    path: "/customers",
  },
  {
    label: "Settings",
    description: "Restaurant configuration",
    path: "/settings",
  },
];

export function Topbar({ onMenuClick, title, subtitle }: TopbarProps) {
  const router = useRouter();

  const { resolvedTheme, setPreference } = useTheme();
  const { data: user, isLoading: isUserLoading } = useCurrentUser();
  const { logout, isPending: isLoggingOut } = useLogout();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const isDark = resolvedTheme === "dark";
  const ThemeIcon = isDark ? Sun : Moon;

  const filteredItems = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return navigationItems;

    return navigationItems.filter(
      (item) =>
        item.label.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query),
    );
  }, [searchTerm]);

  const metadata = user?.user_metadata as Record<string, unknown> | undefined;

  const fullName =
    (typeof metadata?.full_name === "string" && metadata.full_name) ||
    (typeof metadata?.name === "string" && metadata.name) ||
    "";

  const email = user?.email ?? "";

  const displayName =
    fullName ||
    (email ? email.split("@")[0] : "") ||
    (isUserLoading ? "Loading..." : "Admin user");

  const initials = displayName
    .split(/[\s._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  function handleThemeToggle() {
    setPreference(isDark ? "light" : "dark");
  }

  function openSearch() {
    setSearchOpen(true);
    setSearchTerm("");
    setNotificationsOpen(false);
    setProfileOpen(false);
  }

  function closeSearch() {
    setSearchOpen(false);
    setSearchTerm("");
  }

  function navigateTo(path: string) {
    closeSearch();
    setNotificationsOpen(false);
    setProfileOpen(false);
    router.push(path);
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
        setSearchTerm("");
        setNotificationsOpen(false);
        setProfileOpen(false);
      }

      if (event.key === "Escape") {
        setSearchOpen(false);
        setSearchTerm("");
        setNotificationsOpen(false);
        setProfileOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    function handleOutsideClick(event: PointerEvent) {
      const target = event.target as Node;

      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(target)
      ) {
        setNotificationsOpen(false);
      }

      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, []);

  return (
    <>
      <header
        className="sticky top-0 z-20 flex h-18 items-center justify-between gap-3 border-b px-3.5 sm:h-21 sm:gap-5 sm:px-5 lg:px-8.5"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border lg:hidden"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
            }}
            onClick={onMenuClick}
            aria-label="Open navigation"
            type="button"
          >
            <Menu size={20} />
          </button>

          <div className="min-w-0">
            <h1
              className="m-0 truncate text-base font-bold tracking-tight sm:text-[19px]"
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              {title}
            </h1>

            <p
              className="mt-1 hidden text-xs sm:block"
              style={{ color: "var(--text-muted)" }}
            >
              {subtitle}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Global search */}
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

          {/* Theme toggle */}
          <button
            className="grid h-9 w-9 place-items-center rounded-lg border"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
            }}
            onClick={handleThemeToggle}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            type="button"
          >
            <ThemeIcon size={18} />
          </button>

          {/* Notifications */}
          <div className="relative hidden sm:block" ref={notificationsRef}>
            <button
              className="grid h-9 w-9 place-items-center rounded-lg border"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
                color: notificationsOpen
                  ? "var(--accent)"
                  : "var(--text-secondary)",
              }}
              onClick={() => {
                setNotificationsOpen((open) => !open);
                setProfileOpen(false);
              }}
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
              type="button"
            >
              <Bell size={18} />
            </button>

            {notificationsOpen && (
              <div
                className="absolute right-0 top-12 z-40 w-80 overflow-hidden rounded-xl border shadow-(--shadow)"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <div
                  className="flex items-center justify-between border-b px-4 py-3"
                  style={{ borderColor: "var(--border)" }}
                >
                  <h3 className="m-0 text-sm font-bold">Notifications</h3>

                  <span
                    className="text-[10px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    No new alerts
                  </span>
                </div>

                <div className="flex flex-col items-center px-5 py-9 text-center">
                  <span
                    className="mb-3 grid h-12 w-12 place-items-center rounded-full"
                    style={{
                      background: "var(--accent-soft)",
                      color: "var(--accent)",
                    }}
                  >
                    <Bell size={21} />
                  </span>

                  <p className="m-0 text-sm font-semibold">
                    You&apos;re all caught up
                  </p>

                  <p
                    className="mb-0 mt-1 max-w-55 text-xs leading-5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    New order and reservation updates will appear here when
                    notifications are connected.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* User profile */}
          <div className="relative" ref={profileRef}>
            <button
              className="flex items-center gap-2 rounded-lg border-0 bg-transparent py-1 pl-1.5 text-left"
              onClick={() => {
                setProfileOpen((open) => !open);
                setNotificationsOpen(false);
              }}
              aria-label="Open user profile menu"
              aria-expanded={profileOpen}
              type="button"
            >
              <span
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-extrabold"
                style={{
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                {initials || "A"}
              </span>

              <span className="hidden min-w-0 sm:block">
                <strong className="block max-w-32 truncate text-xs">
                  {displayName}
                </strong>

                <span
                  className="mt-1 block text-[10px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  Administrator
                </span>
              </span>

              <ChevronDown
                size={14}
                className="hidden sm:block"
                style={{ color: "var(--text-muted)" }}
              />
            </button>

            {profileOpen && (
              <div
                className="absolute right-0 top-12 z-40 w-64 overflow-hidden rounded-xl border shadow-(--shadow)"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <div
                  className="border-b p-4"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-extrabold"
                      style={{
                        background: "var(--accent-soft)",
                        color: "var(--accent)",
                      }}
                    >
                      {initials || "A"}
                    </span>

                    <div className="min-w-0">
                      <p className="m-0 truncate text-sm font-bold">
                        {displayName}
                      </p>

                      <p
                        className="mb-0 mt-1 truncate text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {isUserLoading
                          ? "Loading account..."
                          : email || "Email unavailable"}
                      </p>
                    </div>
                  </div>

                  <div
                    className="mt-3 text-[10px] font-semibold"
                    style={{ color: "var(--text-muted)" }}
                  >
                    ADMINISTRATOR ACCOUNT
                  </div>
                </div>

                <div className="p-1.5">
                  <button
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-medium transition-colors hover:bg-(--accent-soft)"
                    style={{ color: "var(--text-secondary)" }}
                    onClick={() => navigateTo("/settings")}
                    type="button"
                  >
                    <Settings size={16} />
                    Settings
                    <ArrowRight size={14} className="ml-auto" />
                  </button>

                  <button
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-medium transition-colors hover:bg-(--accent-soft)"
                    style={{ color: "var(--text-secondary)" }}
                    onClick={() => navigateTo("/settings")}
                    type="button"
                  >
                    <UserCircle size={16} />
                    Account settings
                  </button>

                  <div
                    className="my-1 border-t"
                    style={{ borderColor: "var(--border)" }}
                  />

                  <button
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-semibold transition-colors hover:bg-(--accent-soft) disabled:cursor-not-allowed disabled:opacity-60"
                    style={{ color: "var(--danger, var(--text-secondary))" }}
                    onClick={() => logout()}
                    disabled={isLoggingOut}
                    type="button"
                  >
                    <LogOut size={16} />
                    {isLoggingOut ? "Signing out..." : "Sign out"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Global search dialog */}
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
