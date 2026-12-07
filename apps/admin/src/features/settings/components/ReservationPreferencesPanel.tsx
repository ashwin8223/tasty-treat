"use client";

import { Controller, type Control, type FieldErrors } from "react-hook-form";

import { Field } from "../../../components/ui/Field";
import { Panel } from "../../../components/ui/Panel";
import type { SettingsFormValues } from "../types";

interface ReservationPreferencesPanelProps {
  control: Control<SettingsFormValues>;
  errors: FieldErrors<SettingsFormValues>;
}

export function ReservationPreferencesPanel({
  control,
  errors,
}: ReservationPreferencesPanelProps) {
  return (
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

        {errors.reservationDuration && (
          <p className="mt-1 text-[10px]" style={{ color: "var(--accent)" }}>
            {errors.reservationDuration.message}
          </p>
        )}
      </div>
    </Panel>
  );
}
