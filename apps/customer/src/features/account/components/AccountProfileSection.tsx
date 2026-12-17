"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { UserRound, Save } from "lucide-react";

import type { Customer } from "@/features/customers/api/apiCustomers";
import { updateCustomerProfile } from "@/features/customers/actions/customer-profile-actions";
import AccountSectionHeading from "./AccountSectionHeading";

type AccountProfileSectionProps = {
  customer: Customer | null;
  authEmail: string | null;
};

type ProfileFormValues = {
  fullName: string;
  phone: string;
};

export default function AccountProfileSection({
  customer,
  authEmail,
}: AccountProfileSectionProps) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileFormValues>({
    defaultValues: {
      fullName: customer?.fullName ?? "",
      phone: customer?.phone ?? "",
    },
  });

  useEffect(() => {
    reset({
      fullName: customer?.fullName ?? "",
      phone: customer?.phone ?? "",
    });
  }, [customer, reset]);

  async function onSubmit(values: ProfileFormValues) {
    try {
      await updateCustomerProfile(values);

      toast.success("Your profile has been updated.");

      reset(values);
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Your profile could not be updated.",
      );
    }
  }

  return (
    <div>
      <AccountSectionHeading
        eyebrow="PERSONAL INFORMATION"
        title="Personal details"
        description="Manage your personal information and contact details."
      />

      <div className="rounded-2xl border border-(--border) bg-(--surface) p-5 sm:p-6">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-(--surface-2) text-(--accent)">
            <UserRound size={21} />
          </span>

          <div>
            <p className="text-sm font-semibold">Your profile</p>
            <p className="mt-1 text-xs text-(--muted)">
              Update your personal information
            </p>
          </div>
        </div>

        {!customer ? (
          <div className="rounded-xl bg-(--surface-2) p-4">
            <p className="text-sm font-medium">Customer profile not found</p>
            <p className="mt-2 text-xs leading-5 text-(--muted)">
              Your sign-in account is active, but no customer record is
              currently associated with it.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-xs font-bold uppercase tracking-wider text-(--muted)"
              >
                Full name
              </label>

              <input
                id="fullName"
                type="text"
                autoComplete="name"
                maxLength={100}
                placeholder="Enter your full name"
                aria-invalid={!!errors.fullName}
                className="w-full rounded-xl border border-(--border) bg-(--surface-2) px-4 py-3 text-sm outline-none transition placeholder:text-(--muted) focus:border-(--accent)"
                {...register("fullName", {
                  required: "Please enter your full name.",
                  minLength: {
                    value: 2,
                    message: "Name must contain at least 2 characters.",
                  },
                  maxLength: {
                    value: 100,
                    message: "Name cannot exceed 100 characters.",
                  },
                  validate: (value) =>
                    value.trim().length >= 2 || "Please enter a valid name.",
                })}
              />

              {errors.fullName && (
                <p className="mt-2 text-xs text-red-500">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-xs font-bold uppercase tracking-wider text-(--muted)"
              >
                Phone number
              </label>

              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                maxLength={20}
                placeholder="Enter your phone number"
                aria-invalid={!!errors.phone}
                className="w-full rounded-xl border border-(--border) bg-(--surface-2) px-4 py-3 text-sm outline-none transition placeholder:text-(--muted) focus:border-(--accent)"
                {...register("phone", {
                  validate: (value) => {
                    const phone = value.trim();

                    if (!phone) return true;

                    const digits = phone.replace(/\D/g, "");

                    return (
                      (digits.length >= 7 &&
                        digits.length <= 15 &&
                        /^[+]?[\d\s().-]+$/.test(phone)) ||
                      "Please enter a valid phone number."
                    );
                  },
                })}
              />

              {errors.phone && (
                <p className="mt-2 text-xs text-red-500">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-xs font-bold uppercase tracking-wider text-(--muted)"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                value={customer.email || authEmail || ""}
                readOnly
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-(--border) bg-(--surface-2) px-4 py-3 text-sm text-(--muted) opacity-75"
              />

              <p className="mt-2 text-xs text-(--muted)">
                Your email is linked to your sign-in account and cannot be
                changed here.
              </p>
            </div>

            <div className="flex flex-col gap-3 border-t border-(--border) pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-(--muted)">
                Only your name and phone number can be edited.
              </p>

              <button
                type="submit"
                disabled={isSubmitting || !isDirty}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-(--accent) px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Save size={16} />
                {isSubmitting ? "Saving..." : "Save changes"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
