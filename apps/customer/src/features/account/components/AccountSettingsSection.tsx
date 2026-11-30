"use client";

import Link from "next/link";
import { ChevronRight, CircleHelp, LogOut, Trash2 } from "lucide-react";

import AccountSectionHeading from "./AccountSectionHeading";

export default function AccountSettingsSection() {
  return (
    <div>
      <AccountSectionHeading
        eyebrow="PREFERENCES & ACCOUNT"
        title="Account settings"
        description="Manage your account preferences and account-level actions."
      />

      <div className="space-y-3">
        <Link
          href="/contact"
          className="group flex items-center justify-between gap-4 rounded-2xl border border-(--border) bg-(--surface) p-5 transition hover:border-[rgba(232,117,50,0.4)]"
        >
          <span className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-(--surface-2) text-(--accent)">
              <CircleHelp size={18} />
            </span>

            <span>
              <span className="block text-sm font-semibold">
                Help and support
              </span>
              <span className="mt-1 block text-xs text-(--muted)">
                Contact the Tasty Treat team
              </span>
            </span>
          </span>

          <ChevronRight
            size={18}
            className="text-(--muted) transition group-hover:translate-x-0.5 group-hover:text-(--accent)"
          />
        </Link>

        <div className="flex items-center justify-between gap-4 rounded-2xl border border-(--border) bg-(--surface) p-5">
          <span className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-(--surface-2) text-(--muted)">
              <LogOut size={18} />
            </span>

            <span>
              <span className="block text-sm font-semibold">Sign out</span>
              <span className="mt-1 block text-xs text-(--muted)">
                Sign out using the profile menu in the header.
              </span>
            </span>
          </span>
        </div>

        <div className="rounded-2xl border border-red-500/25 bg-red-500/4 p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
              <Trash2 size={18} />
            </span>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-red-300">
                Delete account
              </p>

              <p className="mt-1 text-xs leading-5 text-(--muted)">
                Permanently deleting an account will require identity
                verification and careful handling of existing order records.
                This action will be implemented after the account and order data
                flows are connected.
              </p>

              <span className="mt-3 inline-flex rounded-full border border-red-500/25 px-3 py-1.5 text-[11px] font-semibold text-red-300">
                Not available yet
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
