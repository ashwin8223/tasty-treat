"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { ShieldCheck } from "lucide-react";

import { Panel } from "@/components/ui/Panel";
import { useUpdatePassword } from "@/features/auth/hooks/useUpdatePassword";

import { PasswordField } from "./PasswordField";

type PasswordFormValues = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

const EMPTY_PASSWORD_VALUES: PasswordFormValues = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export function SecuritySettingsSection() {
  const [showPasswords, setShowPasswords] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm<PasswordFormValues>({
    defaultValues: EMPTY_PASSWORD_VALUES,
  });

  const { mutate: changePassword, isPending: isChangingPassword } =
    useUpdatePassword();

  const updatePassword: SubmitHandler<PasswordFormValues> = (values) => {
    changePassword(
      {
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      },
      {
        onSuccess: () => reset(),
      },
    );
  };

  function togglePasswordVisibility() {
    setShowPasswords((current) => !current);
  }

  return (
    <div className="mt-5">
      <Panel
        title="Security"
        description="Manage the password used to access your Admin account."
      >
        <div className="p-4">
          <div className="mb-5 flex items-start gap-3">
            <div
              className="grid h-10 w-10 flex-none place-items-center rounded-xl"
              style={{
                background: "var(--accent-soft)",
                color: "var(--accent)",
              }}
            >
              <ShieldCheck size={20} />
            </div>

            <div>
              <p
                className="m-0 text-xs font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                Change your password
              </p>

              <p
                className="mb-0 mt-1 text-[10px] leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                Verify your current password before setting a new one.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit(updatePassword)}
            className="grid max-w-2xl gap-4"
            noValidate
          >
            <PasswordField
              id="current-password"
              label="Current password"
              placeholder="Enter your current password"
              registration={register("currentPassword", {
                required: "Current password is required.",
                deps: "newPassword",
              })}
              visible={showPasswords}
              onToggleVisibility={togglePasswordVisibility}
              error={errors.currentPassword?.message}
              autoComplete="current-password"
              disabled={isChangingPassword}
            />

            <PasswordField
              id="new-password"
              label="New password"
              placeholder="Enter your new password"
              registration={register("newPassword", {
                required: "New password is required.",
                minLength: {
                  value: 8,
                  message: "Password must contain at least 8 characters.",
                },
                maxLength: {
                  value: 72,
                  message: "Password cannot exceed 72 characters.",
                },
                validate: (value) =>
                  value !== getValues("currentPassword") ||
                  "New password must differ from your current password.",
                deps: "confirmPassword",
              })}
              visible={showPasswords}
              onToggleVisibility={togglePasswordVisibility}
              error={errors.newPassword?.message}
              autoComplete="new-password"
              disabled={isChangingPassword}
            />

            <PasswordField
              id="confirm-password"
              label="Confirm new password"
              placeholder="Re-enter your new password"
              registration={register("confirmPassword", {
                required: "Please confirm your new password.",
                validate: (value) =>
                  value === getValues("newPassword") ||
                  "Passwords do not match.",
              })}
              visible={showPasswords}
              onToggleVisibility={togglePasswordVisibility}
              error={errors.confirmPassword?.message}
              autoComplete="new-password"
              disabled={isChangingPassword}
            />

            <div>
              <button
                type="submit"
                disabled={isChangingPassword}
                className="flex h-10 items-center justify-center gap-2 rounded-lg border-0 px-5 text-xs font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                style={{ background: "var(--accent)" }}
              >
                {isChangingPassword
                  ? "Updating password..."
                  : "Update password"}
              </button>
            </div>
          </form>
        </div>
      </Panel>
    </div>
  );
}
