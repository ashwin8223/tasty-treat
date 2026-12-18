"use client";

import type { RefObject } from "react";
import type { CustomerAddress } from "@/features/customers/api/apiCustomers";

type CheckoutSavedAddressSelectorProps = {
  addresses: CustomerAddress[];
  selectedAddressId: string;
  selectedAddressLabel: string;
  isOpen: boolean;
  dropdownRef: RefObject<HTMLDivElement | null>;
  onToggle: () => void;
  onSelect: (addressId: string) => void;
};

export default function CheckoutSavedAddressSelector({
  addresses,
  selectedAddressId,
  selectedAddressLabel,
  isOpen,
  dropdownRef,
  onToggle,
  onSelect,
}: CheckoutSavedAddressSelectorProps) {
  if (addresses.length === 0) {
    return null;
  }

  return (
    <div className="relative z-20 mb-5 w-full" ref={dropdownRef}>
      <label className="mb-2 block font-sans text-[12px] font-semibold text-foreground">
        Choose a saved address
      </label>

      <button
        type="button"
        className={`flex min-h-10.5 w-full cursor-pointer items-center justify-between gap-2.5 rounded-[7px] border bg-surface px-3.25 text-left text-[11px] text-foreground transition-colors duration-200 hover:border-accent/60 ${
          isOpen ? "border-accent/60" : "border-line"
        }`}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Choose a saved delivery address"
      >
        <span className="truncate">{selectedAddressLabel}</span>

        <svg
          className={`shrink-0 text-accent transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {isOpen && (
        <div
          className="scrollbar-tasty animate-dropdown-appear absolute top-[calc(100%+7px)] left-0 max-h-55 w-full overflow-x-hidden overflow-y-auto rounded-lg border border-accent/20 bg-surface p-1.25 shadow-[0_12px_30px_rgba(0,0,0,0.4)] max-md:max-h-47.5 max-[600px]:max-h-45 max-[700px]:top-auto max-[700px]:bottom-[calc(100%+7px)] max-[700px]:max-h-44"
          role="listbox"
          aria-label="Saved delivery addresses"
        >
          <button
            type="button"
            role="option"
            aria-selected={!selectedAddressId}
            className={`flex min-h-8.5 w-full cursor-pointer items-center justify-between gap-2 rounded-[5px] border-0 px-2.5 py-1.75 text-left text-[11px] transition-colors duration-150 ${
              !selectedAddressId
                ? "bg-accent/13 font-bold text-accent"
                : "bg-transparent text-[#b8bbb5] hover:bg-accent/10 hover:text-foreground"
            }`}
            onClick={() => onSelect("")}
          >
            <span>Enter a new address</span>

            {!selectedAddressId && (
              <span className="text-[12px] font-bold text-accent">✓</span>
            )}
          </button>

          {addresses.map((address) => {
            const isSelected = selectedAddressId === String(address.id);

            return (
              <button
                key={address.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`flex min-h-8.5 w-full cursor-pointer items-center justify-between gap-2 rounded-[5px] border-0 px-2.5 py-1.75 text-left text-[11px] transition-colors duration-150 ${
                  isSelected
                    ? "bg-accent/13 font-bold text-accent"
                    : "bg-transparent text-[#b8bbb5] hover:bg-accent/10 hover:text-foreground"
                }`}
                onClick={() => onSelect(String(address.id))}
              >
                <span className="min-w-0">
                  <span className="block truncate">
                    {address.label || "Saved address"}
                    {address.isDefault ? " (Default)" : ""}
                  </span>

                  {address.address && (
                    <span className="block truncate text-[9px] font-normal opacity-65">
                      {address.address}
                      {address.city ? `, ${address.city}` : ""}
                    </span>
                  )}
                </span>

                {isSelected && (
                  <span className="shrink-0 text-[12px] font-bold text-accent">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
