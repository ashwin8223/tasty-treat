"use client";

import type { MouseEventHandler } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { CartPricingSettings } from "../types/cart";

type CartOrderSummaryProps = {
  subtotal: number;
  total: number;
  settings: CartPricingSettings | null;
  settingsError: string;
  checkoutUnavailable: boolean;
  onCheckoutClick: MouseEventHandler<HTMLAnchorElement>;
};

export default function CartOrderSummary({
  subtotal,
  total,
  settings,
  settingsError,
  checkoutUnavailable,
  onCheckoutClick,
}: CartOrderSummaryProps) {
  return (
    <aside className="sticky top-27.5 rounded-xl border border-line bg-surface p-7.5 max-[700px]:static max-[700px]:p-5">
      <h2 className="mt-0 mb-2 text-[22px] tracking-[-0.04em]">
        Order summary
      </h2>

      <div className="my-4.5 flex justify-between gap-3 text-[11px] text-muted">
        <span>Subtotal</span>
        <strong className="text-foreground">${subtotal.toFixed(2)}</strong>
      </div>

      {settings ? (
        <>
          <p className="text-[9px] leading-[1.6] text-[#858b82]">
            Delivery charges and applicable taxes are calculated at checkout.
          </p>

          <div className="my-4.5 flex justify-between gap-3 border-t border-line pt-4.25 text-[13px] text-muted">
            <span>Estimated total</span>
            <strong className="text-[17px] text-foreground">
              ${total.toFixed(2)}
            </strong>
          </div>
        </>
      ) : (
        <div className="my-4.5 border-t border-line pt-4">
          <p className="text-[9px] leading-[1.6] text-[#858b82]" role="status">
            {settingsError || "Loading pricing information..."}
          </p>

          {!settingsError && (
            <div className="mt-3 h-5 w-28 animate-pulse rounded bg-accent/15" />
          )}
        </div>
      )}

      <Link
        href="/checkout"
        className={`inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-lg border border-transparent bg-accent px-3 text-[12px] font-bold whitespace-nowrap text-[#17130f] transition-[transform,background-color,opacity] duration-200 hover:-translate-y-0.5 hover:bg-accent-hover ${
          checkoutUnavailable
            ? "cursor-not-allowed opacity-60 hover:translate-y-0 hover:bg-accent"
            : ""
        }`}
        aria-disabled={checkoutUnavailable}
        tabIndex={checkoutUnavailable ? -1 : 0}
        onClick={onCheckoutClick}
      >
        Continue to checkout <ArrowRight size={16} />
      </Link>

      <Link
        href="/menu"
        className="mt-4.5 inline-flex items-center gap-2 text-[12px] font-[750] whitespace-nowrap text-accent"
      >
        Add more items
      </Link>
    </aside>
  );
}
