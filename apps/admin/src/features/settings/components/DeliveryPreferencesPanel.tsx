"use client";

import { Controller, type Control, type FieldErrors } from "react-hook-form";

import { Field } from "../../../components/ui/Field";
import { Panel } from "../../../components/ui/Panel";
import type { SettingsFormValues } from "../types";

interface DeliveryPreferencesPanelProps {
  control: Control<SettingsFormValues>;
  errors: FieldErrors<SettingsFormValues>;
}

export function DeliveryPreferencesPanel({
  control,
  errors,
}: DeliveryPreferencesPanelProps) {
  return (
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
                (Number.isFinite(Number(value)) && Number(value) >= 0) ||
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

          {errors.deliveryFee && (
            <p className="mt-1 text-[10px]" style={{ color: "var(--accent)" }}>
              {errors.deliveryFee.message}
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
                (Number.isFinite(Number(value)) && Number(value) >= 0) ||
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

          {errors.minimumOrderAmount && (
            <p className="mt-1 text-[10px]" style={{ color: "var(--accent)" }}>
              {errors.minimumOrderAmount.message}
            </p>
          )}
        </div>
      </div>
    </Panel>
  );
}
