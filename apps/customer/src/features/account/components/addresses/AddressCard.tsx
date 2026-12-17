"use client";

import { MapPin, Pencil, Star, Trash2 } from "lucide-react";
import type { CustomerAddress } from "@/features/customers/api/apiCustomers";

type AddressCardProps = {
  address: CustomerAddress;
  isFormOpen: boolean;
  isDeleting: number | null;
  isSettingDefault: number | null;
  onEdit: (address: CustomerAddress) => void;
  onDelete: (address: CustomerAddress) => void;
  onSetDefault: (addressId: number) => void;
};

export default function AddressCard({
  address,
  isFormOpen,
  isDeleting,
  isSettingDefault,
  onEdit,
  onDelete,
  onSetDefault,
}: AddressCardProps) {
  return (
    <div className="rounded-xl border border-(--border) bg-(--surface) p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-semibold">
            {address.label || "Saved address"}
          </p>

          {address.isDefault && (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              <Star size={12} />
              Default
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(address)}
            disabled={isFormOpen || isDeleting !== null}
            aria-label="Edit address"
            className="rounded-lg border border-(--border) p-2 text-(--muted) transition-colors hover:bg-(--border) disabled:opacity-50"
          >
            <Pencil size={15} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(address)}
            disabled={isDeleting !== null || isFormOpen}
            aria-label="Delete address"
            className="rounded-lg border border-(--border) p-2 text-red-500 transition-colors hover:bg-red-500/10 disabled:opacity-50"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-start gap-2.5 text-sm text-(--muted)">
        <MapPin size={17} className="mt-0.5 shrink-0" />

        <p>
          {[address.address, address.city].filter(Boolean).join(", ") ||
            "No address details available"}
        </p>
      </div>

      {!address.isDefault && (
        <button
          type="button"
          onClick={() => onSetDefault(address.id)}
          disabled={
            isSettingDefault !== null || isDeleting !== null || isFormOpen
          }
          className="mt-4 text-xs font-semibold text-accent transition-opacity hover:opacity-75 disabled:opacity-50"
        >
          {isSettingDefault === address.id ? "Updating..." : "Set as default"}
        </button>
      )}
    </div>
  );
}
