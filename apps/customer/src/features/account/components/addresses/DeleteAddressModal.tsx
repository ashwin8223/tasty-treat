"use client";

import { AlertTriangle, X } from "lucide-react";
import type { CustomerAddress } from "@/features/customers/api/apiCustomers";

type DeleteAddressModalProps = {
  address: CustomerAddress | null;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export default function DeleteAddressModal({
  address,
  isDeleting,
  onClose,
  onConfirm,
}: DeleteAddressModalProps) {
  if (!address) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-address-title"
        className="w-full max-w-md rounded-2xl border border-(--border) bg-(--surface) p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex size-11 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
            <AlertTriangle size={21} />
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            aria-label="Close delete confirmation"
            className="rounded-lg p-2 text-(--muted) transition-colors hover:bg-(--border) disabled:opacity-60"
          >
            <X size={18} />
          </button>
        </div>

        <h3 id="delete-address-title" className="text-lg font-bold">
          Delete this address?
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-(--muted)">
          Are you sure you want to delete your{" "}
          <span className="font-semibold text-(--foreground)">
            {address.label || "saved address"}
          </span>
          ? This action cannot be undone.
        </p>

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="inline-flex min-h-10 items-center justify-center rounded-lg border border-(--border) px-5 text-xs font-semibold transition-colors hover:bg-(--border) disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="inline-flex min-h-10 items-center justify-center rounded-lg bg-red-500 px-5 text-xs font-bold text-white transition-colors hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isDeleting ? "Deleting..." : "Delete address"}
          </button>
        </div>
      </div>
    </div>
  );
}
