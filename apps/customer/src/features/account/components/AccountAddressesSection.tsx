"use client";

import { SubmitEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, MapPin, Plus } from "lucide-react";
import Link from "next/link";
import { toast } from "react-hot-toast";

import {
  addCustomerAddress,
  updateCustomerAddress,
  deleteCustomerAddress,
  setDefaultCustomerAddress,
} from "@/features/customers/actions/customer-address-actions";

import type { CustomerAddress } from "@/features/customers/api/apiCustomers";

import AccountSectionHeading from "./AccountSectionHeading";
import AccountEmptyState from "./AccountEmptyState";

import AddressForm, { type AddressFormData } from "./addresses/AddressForm";
import AddressCard from "./addresses/AddressCard";
import DeleteAddressModal from "./addresses/DeleteAddressModal";

type AccountAddressesSectionProps = {
  addresses: CustomerAddress[];
};

const initialFormData: AddressFormData = {
  label: "",
  address: "",
  city: "",
};

export default function AccountAddressesSection({
  addresses,
}: AccountAddressesSectionProps) {
  const router = useRouter();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<CustomerAddress | null>(
    null,
  );
  const [formData, setFormData] = useState<AddressFormData>(initialFormData);

  const [pendingDeleteAddress, setPendingDeleteAddress] =
    useState<CustomerAddress | null>(null);

  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState<number | null>(null);
  const [isSettingDefault, setIsSettingDefault] = useState<number | null>(null);

  function openAddForm() {
    setEditingAddress(null);
    setFormData(initialFormData);
    setIsFormOpen(true);
  }

  function openEditForm(address: CustomerAddress) {
    setEditingAddress(address);

    setFormData({
      label: address.label ?? "",
      address: address.address ?? "",
      city: address.city ?? "",
    });

    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingAddress(null);
    setFormData(initialFormData);
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSaving(true);

    try {
      const addressData = {
        ...formData,
        latitude: editingAddress?.latitude ?? null,
        longitude: editingAddress?.longitude ?? null,
      };

      if (editingAddress) {
        await updateCustomerAddress(editingAddress.id, addressData);

        toast.success("Your address has been updated successfully.");
      } else {
        await addCustomerAddress(addressData);

        toast.success("Your address has been saved successfully.");
      }

      setIsFormOpen(false);
      setEditingAddress(null);
      setFormData(initialFormData);

      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    if (!pendingDeleteAddress) return;

    const addressId = pendingDeleteAddress.id;

    setIsDeleting(addressId);

    try {
      await deleteCustomerAddress(addressId);

      setPendingDeleteAddress(null);

      toast.success("Your address has been deleted.");

      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Your address could not be deleted.",
      );
    } finally {
      setIsDeleting(null);
    }
  }

  async function handleSetDefault(addressId: number) {
    setIsSettingDefault(addressId);

    try {
      await setDefaultCustomerAddress(addressId);

      toast.success("Your default address has been updated.");

      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Your default address could not be changed.",
      );
    } finally {
      setIsSettingDefault(null);
    }
  }

  function openDeleteConfirmation(address: CustomerAddress) {
    setPendingDeleteAddress(address);
  }

  function closeDeleteConfirmation() {
    if (isDeleting !== null) return;

    setPendingDeleteAddress(null);
  }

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
          {addresses.length} of 3 saved
        </span>
      </div>

      {isFormOpen && (
        <AddressForm
          formData={formData}
          isEditing={Boolean(editingAddress)}
          isSaving={isSaving}
          onChange={setFormData}
          onSubmit={handleSubmit}
          onClose={closeForm}
        />
      )}

      {addresses.length === 0 ? (
        <AccountEmptyState
          icon={MapPin}
          title="No saved addresses yet"
          description="Your saved delivery addresses will be listed here. You’ll be able to add, edit and remove addresses, then choose one at checkout."
          action={
            <button
              type="button"
              onClick={openAddForm}
              className="inline-flex min-h-9.75 items-center justify-center gap-2.5 rounded-lg border border-transparent bg-accent px-4 text-[12px] font-bold text-[#17130f] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent-hover"
            >
              Add an address <Plus size={15} />
            </button>
          }
        />
      ) : (
        <>
          <div className="mb-4 flex justify-end">
            <button
              type="button"
              onClick={openAddForm}
              disabled={addresses.length >= 3 || isFormOpen}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-xs font-bold text-[#17130f] transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={15} />
              Add address
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {addresses.map((address) => (
              <AddressCard
                key={address.id}
                address={address}
                isFormOpen={isFormOpen}
                isDeleting={isDeleting}
                isSettingDefault={isSettingDefault}
                onEdit={openEditForm}
                onDelete={openDeleteConfirmation}
                onSetDefault={handleSetDefault}
              />
            ))}
          </div>
        </>
      )}

      {addresses.length > 0 && (
        <p className="mt-5 text-xs text-(--muted)">
          Your default address can be selected during checkout.
        </p>
      )}

      <div className="mt-5">
        <Link
          href="/checkout"
          className="inline-flex items-center gap-2 text-xs font-semibold text-(--muted) transition-colors hover:text-accent"
        >
          Continue to checkout <ArrowRight size={14} />
        </Link>
      </div>

      <DeleteAddressModal
        address={pendingDeleteAddress}
        isDeleting={isDeleting !== null}
        onClose={closeDeleteConfirmation}
        onConfirm={handleDelete}
      />
    </div>
  );
}
