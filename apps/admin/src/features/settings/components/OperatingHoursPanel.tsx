"use client";

import {
  Controller,
  type Control,
  type FieldErrors,
  type UseFormGetValues,
} from "react-hook-form";

import { Select, type SelectOption } from "@/components/ui/Select";
import { Panel } from "@/components/ui/Panel";

import type { SettingsFormValues } from "../types";

type OperatingHoursPanelProps = {
  control: Control<SettingsFormValues>;
  getValues: UseFormGetValues<SettingsFormValues>;
  errors: FieldErrors<SettingsFormValues>;
};

function formatTimeLabel(hours: number, minutes: number): string {
  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;
  const displayMinutes = String(minutes).padStart(2, "0");

  return `${displayHours}:${displayMinutes} ${period}`;
}

const TIME_OPTIONS: SelectOption[] = Array.from({ length: 96 }, (_, index) => {
  const totalMinutes = index * 15;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const value = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;

  return {
    value,
    label: formatTimeLabel(hours, minutes),
  };
});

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
        <div>
          <Controller
            name="openingTime"
            control={control}
            rules={{
              deps: ["closingTime"],
            }}
            render={({ field }) => (
              <label className="block">
                <span
                  className="mb-1.5 block text-[11px] font-semibold"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Opening time
                </span>

                <Select
                  value={field.value}
                  options={TIME_OPTIONS}
                  onChange={field.onChange}
                  ariaLabel="Opening time"
                  className="w-full"
                />
              </label>
            )}
          />
        </div>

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
              <label className="block">
                <span
                  className="mb-1.5 block text-[11px] font-semibold"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Closing time
                </span>

                <Select
                  value={field.value}
                  options={TIME_OPTIONS}
                  onChange={field.onChange}
                  ariaLabel="Closing time"
                  className="w-full"
                />
              </label>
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
