"use client";

import { X } from "lucide-react";
import { SubmitEvent } from "react";

export type AddressFormData = {
  label: string;
  address: string;
  city: string;
};

type AddressFormProps = {
  formData: AddressFormData;
  isEditing: boolean;
  isSaving: boolean;
  onChange: (data: AddressFormData) => void;
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
  onClose: () => void;
};

export default function AddressForm({
  formData,
  isEditing,
  isSaving,
  onChange,
  onSubmit,
  onClose,
}: AddressFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="mb-5 rounded-xl border border-(--border) bg-(--surface) p-5"
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold">
          {isEditing ? "Edit address" : "Add a new address"}
        </h3>

        <button
          type="button"
          onClick={onClose}
          disabled={isSaving}
          aria-label="Close address form"
          className="rounded-lg p-2 text-(--muted) transition-colors hover:bg-(--border)"
        >
          <X size={18} />
        </button>
      </div>

      <div className="grid gap-4">
        <div>
          <label
            htmlFor="address-label"
            className="mb-2 block text-xs font-semibold"
          >
            Address label
          </label>

          <input
            id="address-label"
            type="text"
            maxLength={50}
            placeholder="Home, Work, etc."
            value={formData.label}
            onChange={(event) =>
              onChange({
                ...formData,
                label: event.target.value,
              })
            }
            className="min-h-11 w-full rounded-lg border border-(--border) bg-transparent px-3 text-sm outline-none transition-colors focus:border-accent"
          />
        </div>

        <div>
          <label
            htmlFor="address-details"
            className="mb-2 block text-xs font-semibold"
          >
            Street address
          </label>

          <textarea
            id="address-details"
            required
            maxLength={500}
            rows={3}
            placeholder="Enter your house number, street and area"
            value={formData.address}
            onChange={(event) =>
              onChange({
                ...formData,
                address: event.target.value,
              })
            }
            className="w-full resize-y rounded-lg border border-(--border) bg-transparent px-3 py-3 text-sm outline-none transition-colors focus:border-accent"
          />
        </div>

        <div>
          <label
            htmlFor="address-city"
            className="mb-2 block text-xs font-semibold"
          >
            City
          </label>

          <input
            id="address-city"
            type="text"
            required
            maxLength={100}
            placeholder="Enter your city"
            value={formData.city}
            onChange={(event) =>
              onChange({
                ...formData,
                city: event.target.value,
              })
            }
            className="min-h-11 w-full rounded-lg border border-(--border) bg-transparent px-3 text-sm outline-none transition-colors focus:border-accent"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex min-h-10 items-center justify-center rounded-lg bg-accent px-5 text-xs font-bold text-[#17130f] transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving
            ? "Saving..."
            : isEditing
              ? "Update address"
              : "Save address"}
        </button>

        <button
          type="button"
          onClick={onClose}
          disabled={isSaving}
          className="inline-flex min-h-10 items-center justify-center rounded-lg border border-(--border) px-5 text-xs font-semibold transition-colors hover:bg-(--border)"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
