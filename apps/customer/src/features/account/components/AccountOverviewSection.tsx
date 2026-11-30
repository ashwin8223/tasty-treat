"use client";

import { ArrowRight, MapPin, UserRound, ShieldCheck } from "lucide-react";

import AccountSectionHeading from "./AccountSectionHeading";
import type { AccountSection } from "../types/account";

type AccountOverviewSectionProps = {
  onSectionChange: (section: AccountSection) => void;
};

export default function AccountOverviewSection({
  onSectionChange,
}: AccountOverviewSectionProps) {
  return (
    <div>
      <AccountSectionHeading
        eyebrow="ACCOUNT OVERVIEW"
        title="Welcome to your account"
        description="Everything you need to manage your Tasty Treat experience, all in one place."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onSectionChange("addresses")}
          className="group rounded-2xl border border-(--border) bg-(--surface) p-5 text-left transition hover:-translate-y-0.5 hover:border-[rgba(232,117,50,0.45)]"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-(--surface-2) text-(--accent)">
            <MapPin size={20} />
          </span>

          <span className="mt-5 flex items-center justify-between gap-3">
            <span className="text-base font-semibold">Saved addresses</span>
            <ArrowRight
              size={17}
              className="text-(--muted) transition group-hover:translate-x-1 group-hover:text-(--accent)"
            />
          </span>

          <span className="mt-2 block text-sm leading-6 text-(--muted)">
            Keep up to three delivery addresses ready for checkout.
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSectionChange("profile")}
          className="group rounded-2xl border border-(--border) bg-(--surface) p-5 text-left transition hover:-translate-y-0.5 hover:border-[rgba(232,117,50,0.45)]"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-(--surface-2) text-(--accent)">
            <UserRound size={20} />
          </span>

          <span className="mt-5 flex items-center justify-between gap-3">
            <span className="text-base font-semibold">Personal details</span>
            <ArrowRight
              size={17}
              className="text-(--muted) transition group-hover:translate-x-1 group-hover:text-(--accent)"
            />
          </span>

          <span className="mt-2 block text-sm leading-6 text-(--muted)">
            Review and manage your personal information.
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSectionChange("security")}
          className="group rounded-2xl border border-(--border) bg-(--surface) p-5 text-left transition hover:-translate-y-0.5 hover:border-[rgba(232,117,50,0.45)]"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-(--surface-2) text-(--accent)">
            <ShieldCheck size={20} />
          </span>

          <span className="mt-5 flex items-center justify-between gap-3">
            <span className="text-base font-semibold">Security</span>
            <ArrowRight
              size={17}
              className="text-(--muted) transition group-hover:translate-x-1 group-hover:text-(--accent)"
            />
          </span>

          <span className="mt-2 block text-sm leading-6 text-(--muted)">
            Manage your password and account security.
          </span>
        </button>
      </div>
    </div>
  );
}
