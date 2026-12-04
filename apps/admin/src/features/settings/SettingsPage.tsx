"use client";

import { useEffect, useState } from "react";
import {
  Controller,
  useForm,
  type SubmitHandler,
  type UseFormRegisterReturn,
} from "react-hook-form";
import { Eye, EyeOff, LockKeyhole, Save, ShieldCheck } from "lucide-react";

import { Field } from "../../components/ui/Field";
import { PageHeading } from "../../components/ui/PageHeading";
import { Panel } from "../../components/ui/Panel";
import { PrimaryButton } from "../../components/ui/PrimaryButton";
import { useUpdatePassword } from "../auth/useUpdatePassword";
import { useSettings } from "./useSettings";
import { useSaveSettings } from "./useSaveSettings";
import type { SettingsInput, SettingsRecord } from "./apiSettings";

// Form types

interface SettingsFormValues {
  openingTime: string;
  closingTime: string;
  deliveryFee: string;
  minimumOrderAmount: string;
  taxRate: string;
  reservationDuration: string;
}

interface PasswordFormValues {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const EMPTY_SETTINGS: SettingsFormValues = {
  openingTime: "",
  closingTime: "",
  deliveryFee: "",
  minimumOrderAmount: "",
  taxRate: "",
  reservationDuration: "",
};

function formatTime(value: string | null): string {
  return value ? value.slice(0, 5) : "";
}

function formatNumber(value: number | null): string {
  return value === null ? "" : String(value);
}

function toFormValues(settings: SettingsRecord | null): SettingsFormValues {
  if (!settings) {
    return EMPTY_SETTINGS;
  }

  return {
    openingTime: formatTime(settings.openingTime),
    closingTime: formatTime(settings.closingTime),
    deliveryFee: formatNumber(settings.deliveryFee),
    minimumOrderAmount: formatNumber(settings.minimumOrderAmount),
    taxRate: formatNumber(settings.taxRate),
    reservationDuration: formatNumber(settings.reservationDuration),
  };
}

function toSettingsInput(values: SettingsFormValues): SettingsInput {
  const nullableNumber = (value: string): number | null =>
    value.trim() === "" ? null : Number(value);

  return {
    openingTime: values.openingTime || null,
    closingTime: values.closingTime || null,
    deliveryFee: nullableNumber(values.deliveryFee),
    minimumOrderAmount: nullableNumber(values.minimumOrderAmount),
    taxRate: nullableNumber(values.taxRate),
    reservationDuration: nullableNumber(values.reservationDuration),
  };
}

// Reusable password input

interface PasswordFieldProps {
  id: string;
  label: string;
  placeholder: string;
  registration: UseFormRegisterReturn;
  visible: boolean;
  onToggleVisibility: () => void;
  error?: string;
  autoComplete: string;
  disabled: boolean;
}

function PasswordField({
  id,
  label,
  placeholder,
  registration,
  visible,
  onToggleVisibility,
  error,
  autoComplete,
  disabled,
}: PasswordFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-[11px] font-semibold"
        style={{ color: "var(--text-secondary)" }}
      >
        {label}
      </label>

      <div
        className="flex h-11 items-center gap-2 rounded-lg border px-3"
        style={{
          background: "var(--surface)",
          borderColor: error ? "var(--accent)" : "var(--border)",
        }}
      >
        <LockKeyhole size={16} style={{ color: "var(--text-muted)" }} />

        <input
          {...registration}
          id={id}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={!!error}
          className="w-full border-0 bg-transparent text-xs outline-none"
          style={{ color: "var(--text-primary)" }}
        />

        <button
          type="button"
          onClick={onToggleVisibility}
          disabled={disabled}
          className="border-0 bg-transparent p-1"
          style={{ color: "var(--text-muted)" }}
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>

      {error && (
        <p className="mt-1 text-[10px]" style={{ color: "var(--accent)" }}>
          {error}
        </p>
      )}
    </div>
  );
}

// Main Settings page

export function SettingsPage() {
  const [showPasswords, setShowPasswords] = useState(false);

  // Restaurant settings query and mutation.

  const {
    data: settings,
    isLoading: isLoadingSettings,
    isError: isSettingsError,
    error: settingsError,
  } = useSettings();

  const { mutate: saveSettingsMutation, isPending: isSavingSettings } =
    useSaveSettings();

  const settingsForm = useForm<SettingsFormValues>({
    defaultValues: EMPTY_SETTINGS,
  });

  const {
    control,
    handleSubmit: handleSettingsSubmit,
    getValues: getSettingsValues,
    reset: resetSettings,
    formState: { errors: settingsErrors },
  } = settingsForm;

  useEffect(() => {
    if (!isLoadingSettings && !isSettingsError) {
      resetSettings(toFormValues(settings ?? null));
    }
  }, [settings, isLoadingSettings, isSettingsError, resetSettings]);

  const saveSettings: SubmitHandler<SettingsFormValues> = (values) => {
    saveSettingsMutation({
      id: settings?.id ?? null,
      values: toSettingsInput(values),
    });
  };

  // Password form.

  const {
    register,
    handleSubmit: handlePasswordSubmit,
    getValues: getPasswordValues,
    reset: resetPasswordForm,
    formState: { errors: passwordErrors },
  } = useForm<PasswordFormValues>({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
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
        onSuccess: () => {
          resetPasswordForm();
        },
      },
    );
  };

  function togglePasswordVisibility() {
    setShowPasswords((current) => !current);
  }

  return (
    <div>
      <PageHeading
        title="Restaurant settings"
        description="Configure operating hours, delivery preferences and reservation defaults."
        action={
          <PrimaryButton
            onClick={() => void handleSettingsSubmit(saveSettings)()}
          >
            <Save size={15} />
            {isSavingSettings ? "Saving..." : "Save changes"}
          </PrimaryButton>
        }
      />

      {/* Restaurant settings */}

      {isLoadingSettings && (
        <div
          className="rounded-xl border p-6 text-center text-xs"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-muted)",
          }}
        >
          Loading restaurant settings...
        </div>
      )}

      {isSettingsError && (
        <div
          className="rounded-xl border p-5 text-xs"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--accent)",
          }}
        >
          Failed to load restaurant settings: {settingsError.message}
        </div>
      )}

      {!isLoadingSettings && !isSettingsError && (
        <form onSubmit={handleSettingsSubmit(saveSettings)}>
          <div className="grid gap-4 xl:grid-cols-2">
            {/* Operating hours */}

            <Panel
              title="Operating hours"
              description="Configure the restaurant's daily opening and closing times."
            >
              <div className="grid gap-4 p-4 sm:grid-cols-2">
                <Controller
                  name="openingTime"
                  control={control}
                  render={({ field }) => (
                    <Field
                      label="Opening time"
                      value={field.value}
                      onChange={field.onChange}
                      type="time"
                    />
                  )}
                />

                <div>
                  <Controller
                    name="closingTime"
                    control={control}
                    rules={{
                      validate: (value) => {
                        const openingTime = getSettingsValues("openingTime");

                        if (!openingTime || !value) {
                          return true;
                        }

                        return (
                          value > openingTime ||
                          "Closing time must be later than opening time."
                        );
                      },
                    }}
                    render={({ field }) => (
                      <Field
                        label="Closing time"
                        value={field.value}
                        onChange={field.onChange}
                        type="time"
                      />
                    )}
                  />

                  {settingsErrors.closingTime && (
                    <p
                      className="mt-1 text-[10px]"
                      style={{ color: "var(--accent)" }}
                    >
                      {settingsErrors.closingTime.message}
                    </p>
                  )}
                </div>
              </div>
            </Panel>

            {/* Delivery preferences */}

            <Panel
              title="Delivery preferences"
              description="Configure the delivery fee and minimum order amount."
            >
              <div className="grid gap-4 p-4 sm:grid-cols-2">
                <div>
                  <Controller
                    name="deliveryFee"
                    control={control}
                    rules={{
                      validate: (value) =>
                        value.trim() === "" ||
                        (Number.isFinite(Number(value)) &&
                          Number(value) >= 0) ||
                        "Enter a valid non-negative delivery fee.",
                    }}
                    render={({ field }) => (
                      <Field
                        label="Delivery fee"
                        value={field.value}
                        onChange={field.onChange}
                        type="number"
                      />
                    )}
                  />

                  {settingsErrors.deliveryFee && (
                    <p
                      className="mt-1 text-[10px]"
                      style={{ color: "var(--accent)" }}
                    >
                      {settingsErrors.deliveryFee.message}
                    </p>
                  )}
                </div>

                <div>
                  <Controller
                    name="minimumOrderAmount"
                    control={control}
                    rules={{
                      validate: (value) =>
                        value.trim() === "" ||
                        (Number.isFinite(Number(value)) &&
                          Number(value) >= 0) ||
                        "Enter a valid non-negative minimum order amount.",
                    }}
                    render={({ field }) => (
                      <Field
                        label="Minimum order amount"
                        value={field.value}
                        onChange={field.onChange}
                        type="number"
                      />
                    )}
                  />

                  {settingsErrors.minimumOrderAmount && (
                    <p
                      className="mt-1 text-[10px]"
                      style={{ color: "var(--accent)" }}
                    >
                      {settingsErrors.minimumOrderAmount.message}
                    </p>
                  )}
                </div>
              </div>
            </Panel>

            {/* Tax preferences */}

            <Panel
              title="Tax preferences"
              description="Configure the tax rate used in order calculations."
            >
              <div className="max-w-sm p-4">
                <Controller
                  name="taxRate"
                  control={control}
                  rules={{
                    validate: (value) =>
                      value.trim() === "" ||
                      (Number.isFinite(Number(value)) && Number(value) >= 0) ||
                      "Enter a valid non-negative tax rate.",
                  }}
                  render={({ field }) => (
                    <Field
                      label="Tax rate"
                      value={field.value}
                      onChange={field.onChange}
                      type="number"
                    />
                  )}
                />

                {settingsErrors.taxRate && (
                  <p
                    className="mt-1 text-[10px]"
                    style={{ color: "var(--accent)" }}
                  >
                    {settingsErrors.taxRate.message}
                  </p>
                )}
              </div>
            </Panel>

            {/* Reservation preferences */}

            <Panel
              title="Reservation preferences"
              description="Set the default duration for restaurant reservations."
            >
              <div className="max-w-sm p-4">
                <Controller
                  name="reservationDuration"
                  control={control}
                  rules={{
                    validate: (value) =>
                      value.trim() === "" ||
                      (Number.isInteger(Number(value)) && Number(value) > 0) ||
                      "Enter a valid positive whole number of minutes.",
                  }}
                  render={({ field }) => (
                    <Field
                      label="Reservation duration (minutes)"
                      value={field.value}
                      onChange={field.onChange}
                      type="number"
                    />
                  )}
                />

                {settingsErrors.reservationDuration && (
                  <p
                    className="mt-1 text-[10px]"
                    style={{ color: "var(--accent)" }}
                  >
                    {settingsErrors.reservationDuration.message}
                  </p>
                )}
              </div>
            </Panel>
          </div>

          {/* Settings save actions */}

          <div className="mt-4 flex items-center justify-between gap-3">
            <p
              className="m-0 text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              {settings
                ? "Changes are saved to your restaurant settings."
                : "No settings record exists yet. Saving will create the first record."}
            </p>

            <PrimaryButton
              onClick={() => void handleSettingsSubmit(saveSettings)()}
            >
              <Save size={15} />
              {isSavingSettings ? "Saving..." : "Save changes"}
            </PrimaryButton>
          </div>
        </form>
      )}

      {/* Security settings */}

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
              onSubmit={handlePasswordSubmit(updatePassword)}
              className="grid max-w-2xl gap-4"
              noValidate
            >
              <PasswordField
                id="current-password"
                label="Current password"
                placeholder="Enter your current password"
                registration={register("currentPassword", {
                  required: "Current password is required.",
                })}
                visible={showPasswords}
                onToggleVisibility={togglePasswordVisibility}
                error={passwordErrors.currentPassword?.message}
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
                  validate: (value) =>
                    value !== getPasswordValues("currentPassword") ||
                    "New password must differ from your current password.",
                  deps: "confirmPassword",
                })}
                visible={showPasswords}
                onToggleVisibility={togglePasswordVisibility}
                error={passwordErrors.newPassword?.message}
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
                    value === getPasswordValues("newPassword") ||
                    "Passwords do not match.",
                })}
                visible={showPasswords}
                onToggleVisibility={togglePasswordVisibility}
                error={passwordErrors.confirmPassword?.message}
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
    </div>
  );
}
