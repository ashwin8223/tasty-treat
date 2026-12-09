"use client";

import {
  Controller,
  type Control,
  type FieldErrors,
  type UseFormGetValues,
} from "react-hook-form";

import { Field } from "@/components/ui/Field";
import { Panel } from "@/components/ui/Panel";

import type { SettingsFormValues } from "../types";

type OperatingHoursPanelProps = {
  control: Control<SettingsFormValues>;
  getValues: UseFormGetValues<SettingsFormValues>;
  errors: FieldErrors<SettingsFormValues>;
};

export function OperatingHoursPanel({
  control,
  getValues,
  errors,
}: OperatingHoursPanelProps) {
  return (
    <Panel
      title="Operating hours"
      description="Configure the restaurant's daily opening and closing times."
    >
      <div className="grid gap-4 p-4 sm:grid-cols-2">
        <Controller
          name="openingTime"
          control={control}
          rules={{
            deps: ["closingTime"],
          }}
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
                const openingTime = getValues("openingTime");

                if (!openingTime || !value) return true;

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

          {errors.closingTime && (
            <p className="mt-1 text-[10px]" style={{ color: "var(--accent)" }}>
              {errors.closingTime.message}
            </p>
          )}
        </div>
      </div>
    </Panel>
  );
}
