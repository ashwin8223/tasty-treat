"use client";

import { UserRound } from "lucide-react";

import AccountSectionHeading from "./AccountSectionHeading";

export default function AccountProfileSection() {
  return (
    <div>
      <AccountSectionHeading
        eyebrow="PERSONAL INFORMATION"
        title="Personal details"
        description="Your account profile and contact information will be managed here."
      />

      <div className="rounded-2xl border border-(--border) bg-(--surface) p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-(--surface-2) text-(--accent)">
            <UserRound size={21} />
          </span>

          <div>
            <p className="text-sm font-semibold">Your profile</p>
            <p className="mt-1 text-xs text-(--muted)">
              Profile information from your account
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-(--surface-2) p-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-(--muted)">
              Full name
            </p>
            <p className="mt-2 text-sm text-(--muted)">Not connected yet</p>
          </div>

          <div className="rounded-xl bg-(--surface-2) p-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-(--muted)">
              Email address
            </p>
            <p className="mt-2 text-sm text-(--muted)">
              Managed by your sign-in account
            </p>
          </div>

          <div className="rounded-xl bg-(--surface-2) p-4 sm:col-span-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-(--muted)">
              Phone number
            </p>
            <p className="mt-2 text-sm text-(--muted)">Not connected yet</p>
          </div>
        </div>

        <p className="mt-5 text-xs leading-5 text-(--muted)">
          Profile editing will be enabled when the account profile fields are
          connected.
        </p>
      </div>
    </div>
  );
}
