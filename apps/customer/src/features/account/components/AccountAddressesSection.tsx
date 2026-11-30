"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import AccountSectionHeading from "./AccountSectionHeading";
import AccountEmptyState from "./AccountEmptyState";

export default function AccountAddressesSection() {
  return (
    <div>
      <AccountSectionHeading
        eyebrow="DELIVERY DETAILS"
        title="Saved addresses"
        description="Save your frequently used delivery locations and select one quickly during checkout."
      />

      <div className="mb-5 flex flex-col gap-3 rounded-xl border border-(--border) bg-(--surface) p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold">Your address book</p>
          <p className="mt-1 text-xs text-(--muted)">
            You can save up to 3 addresses to your account.
          </p>
        </div>

        <span className="w-fit rounded-full border border-(--border) px-3 py-1.5 text-xs font-semibold text-(--muted)">
          0 of 3 saved
        </span>
      </div>

      <AccountEmptyState
        icon={MapPin}
        title="No saved addresses yet"
        description="Your saved delivery addresses will be listed here. You’ll be able to add, edit and remove addresses, then choose one at checkout."
        action={
          <Link
            href="/checkout"
            className="inline-flex min-h-9.75 items-center justify-center gap-2.5 rounded-lg border border-transparent bg-accent px-4 text-[12px] font-bold text-[#17130f] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent-hover"
          >
            Add an address at checkout <ArrowRight size={15} />
          </Link>
        }
      />
    </div>
  );
}
