"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "react-hot-toast";
import { LockKeyhole, Save } from "lucide-react";

import { changePassword } from "@/features/auth/api/auth";
import AccountSectionHeading from "./AccountSectionHeading";

type PasswordFormValues = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

type AccountSecuritySectionProps = {
  hasEmailPassword: boolean;
};

export default function AccountSecuritySection({
  hasEmailPassword,
}: AccountSecuritySectionProps) {
  const [isPasswordFormOpen, setIsPasswordFormOpen] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PasswordFormValues>({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const newPassword = useWatch({
    control,
    name: "newPassword",
  });

  async function onSubmit(values: PasswordFormValues) {
    try {
      await changePassword(values.currentPassword, values.newPassword);

      toast.success("Your password has been updated successfully.");

      reset();
      setIsPasswordFormOpen(false);
      setShowCurrentPassword(false);
      setShowNewPassword(false);
      setShowConfirmPassword(false);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to update your password.",
      );
    }
  }

  function cancelPasswordChange() {
    reset();
    setIsPasswordFormOpen(false);
    setShowCurrentPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);
  }

  return (
    <div>
      <AccountSectionHeading
        eyebrow="ACCOUNT SECURITY"
        title="Security"
        description="Manage how you access and protect your Tasty Treat account."
      />

      <div className="space-y-3">
        {/* Password */}
        <div className="rounded-2xl border border-(--border) bg-(--surface) p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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

            {hasEmailPassword ? (
              <button
                type="button"
                onClick={() => {
                  if (isPasswordFormOpen) {
                    cancelPasswordChange();
                  } else {
                    setIsPasswordFormOpen(true);
                  }
                }}
                className="w-fit rounded-xl border border-(--border) px-4 py-2 text-xs font-semibold transition hover:border-(--accent) hover:text-(--accent)"
              >
                {isPasswordFormOpen ? "Cancel" : "Change password"}
              </button>
            ) : (
              <span className="w-fit rounded-full border border-(--border) px-3 py-1.5 text-xs text-(--muted)">
                Managed by Google
              </span>
            )}
          </div>

          {!hasEmailPassword && (
            <p className="mt-4 rounded-xl bg-(--surface-2) p-4 text-xs leading-5 text-(--muted)">
              You signed in using Google. Your password is managed by your
              Google account, so there&apos;s no Tasty Treat password to change
              here.
            </p>
          )}

          {hasEmailPassword && isPasswordFormOpen && (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="mt-6 space-y-5 border-t border-(--border) pt-6"
            >
              {/* Current password */}
              <div>
                <label
                  htmlFor="currentPassword"
                  className="mb-2 block text-xs font-bold uppercase tracking-wider text-(--muted)"
                >
                  Current password
                </label>

                <div className="relative">
                  <input
                    id="currentPassword"
                    type={showCurrentPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your current password"
                    aria-invalid={!!errors.currentPassword}
                    className="w-full rounded-xl border border-(--border) bg-(--surface-2) px-4 py-3 pr-16 text-sm outline-none transition placeholder:text-(--muted) focus:border-(--accent)"
                    {...register("currentPassword", {
                      required: "Please enter your current password.",
                    })}
                  />

                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword((show) => !show)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-(--muted) hover:text-(--accent)"
                    aria-label={
                      showCurrentPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showCurrentPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {errors.currentPassword && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.currentPassword.message}
                  </p>
                )}
              </div>

              {/* New password */}
              <div>
                <label
                  htmlFor="newPassword"
                  className="mb-2 block text-xs font-bold uppercase tracking-wider text-(--muted)"
                >
                  New password
                </label>

                <div className="relative">
                  <input
                    id="newPassword"
                    type={showNewPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Enter your new password"
                    aria-invalid={!!errors.newPassword}
                    className="w-full rounded-xl border border-(--border) bg-(--surface-2) px-4 py-3 pr-16 text-sm outline-none transition placeholder:text-(--muted) focus:border-(--accent)"
                    {...register("newPassword", {
                      required: "Please enter your new password.",
                      minLength: {
                        value: 8,
                        message: "Password must be at least 8 characters.",
                      },
                      maxLength: {
                        value: 72,
                        message: "Password cannot exceed 72 characters.",
                      },
                    })}
                  />

                  <button
                    type="button"
                    onClick={() => setShowNewPassword((show) => !show)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-(--muted) hover:text-(--accent)"
                    aria-label={
                      showNewPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showNewPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {errors.newPassword && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.newPassword.message}
                  </p>
                )}
              </div>

              {/* Confirm new password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-xs font-bold uppercase tracking-wider text-(--muted)"
                >
                  Confirm new password
                </label>

                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Confirm your new password"
                    aria-invalid={!!errors.confirmPassword}
                    className="w-full rounded-xl border border-(--border) bg-(--surface-2) px-4 py-3 pr-16 text-sm outline-none transition placeholder:text-(--muted) focus:border-(--accent)"
                    {...register("confirmPassword", {
                      required: "Please confirm your new password.",
                      validate: (value) =>
                        value === newPassword || "Passwords do not match.",
                    })}
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((show) => !show)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-(--muted) hover:text-(--accent)"
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 border-t border-(--border) pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-(--muted)">
                  Use at least 8 characters for your new password.
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-(--accent) px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Save size={16} />
                  {isSubmitting ? "Updating..." : "Update password"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
