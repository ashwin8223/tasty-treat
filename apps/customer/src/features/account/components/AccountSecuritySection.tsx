"use client";

import { LockKeyhole, Bell, CreditCard } from "lucide-react";

import AccountSectionHeading from "./AccountSectionHeading";

export default function AccountSecuritySection() {
  return (
    <div>
      <AccountSectionHeading
        eyebrow="ACCOUNT SECURITY"
        title="Security"
        description="Manage how you access and protect your Tasty Treat account."
      />

      <div className="space-y-3">
        <div className="flex flex-col gap-4 rounded-2xl border border-(--border) bg-(--surface) p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--surface-2) text-(--accent)">
              <LockKeyhole size={18} />
            </span>

            <div>
              <p className="text-sm font-semibold">Password</p>
              <p className="mt-1 text-xs leading-5 text-(--muted)">
                Change the password you use to sign in.
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full border border-(--border) px-3 py-1.5 text-xs text-(--muted)">
            Coming soon
          </span>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-(--border) bg-(--surface) p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--surface-2) text-(--accent)">
              <Bell size={18} />
            </span>

            <div>
              <p className="text-sm font-semibold">Account notifications</p>
              <p className="mt-1 text-xs leading-5 text-(--muted)">
                Notification preferences can be managed here in a future update.
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full border border-(--border) px-3 py-1.5 text-xs text-(--muted)">
            Coming soon
          </span>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-(--border) bg-(--surface) p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--surface-2) text-(--accent)">
              <CreditCard size={18} />
            </span>

            <div>
              <p className="text-sm font-semibold">Payment methods</p>
              <p className="mt-1 text-xs leading-5 text-(--muted)">
                No payment methods are stored for this demo checkout.
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full border border-(--border) px-3 py-1.5 text-xs text-(--muted)">
            Not available
          </span>
        </div>
      </div>
    </div>
  );
}
