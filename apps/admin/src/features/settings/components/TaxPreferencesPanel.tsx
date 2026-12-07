"use client";

import { Controller, type Control, type FieldErrors } from "react-hook-form";

import { Field } from "../../../components/ui/Field";
import { Panel } from "../../../components/ui/Panel";
import type { SettingsFormValues } from "../types";

interface TaxPreferencesPanelProps {
  control: Control<SettingsFormValues>;
  errors: FieldErrors<SettingsFormValues>;
}

export function TaxPreferencesPanel({
  control,
  errors,
}: TaxPreferencesPanelProps) {
  return (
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

        {errors.taxRate && (
          <p className="mt-1 text-[10px]" style={{ color: "var(--accent)" }}>
            {errors.taxRate.message}
          </p>
        )}
      </div>
    </Panel>
  );
}
