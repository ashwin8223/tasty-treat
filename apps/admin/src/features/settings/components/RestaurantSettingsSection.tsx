"use client";

import { useEffect } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Save } from "lucide-react";

import { useSaveSettings } from "../hooks/useSaveSettings";
import {
  EMPTY_SETTINGS,
  toFormValues,
  toSettingsInput,
} from "../utils/settingsFormUtils";
import type { SettingsRecord } from "../api/apiSettings";
import type { SettingsFormValues } from "../types";

import { DeliveryPreferencesPanel } from "./DeliveryPreferencesPanel";
import { OperatingHoursPanel } from "./OperatingHoursPanel";
import { ReservationPreferencesPanel } from "./ReservationPreferencesPanel";
import { TaxPreferencesPanel } from "./TaxPreferencesPanel";

type RestaurantSettingsSectionProps = {
  settings: SettingsRecord | null;
};

export function RestaurantSettingsSection({
  settings,
}: RestaurantSettingsSectionProps) {
  const { mutate: saveSettingsMutation, isPending: isSavingSettings } =
    useSaveSettings();

  const {
    control,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm<SettingsFormValues>({
    defaultValues: EMPTY_SETTINGS,
  });

  useEffect(() => {
    reset(toFormValues(settings));
  }, [settings, reset]);

  const saveSettings: SubmitHandler<SettingsFormValues> = (values) => {
    saveSettingsMutation({
      id: settings?.id ?? null,
      values: toSettingsInput(values),
    });
  };

  return (
    <form onSubmit={handleSubmit(saveSettings)}>
      <div className="grid gap-4 xl:grid-cols-2">
        <OperatingHoursPanel
          control={control}
          getValues={getValues}
          errors={errors}
        />

        <DeliveryPreferencesPanel control={control} errors={errors} />

        <TaxPreferencesPanel control={control} errors={errors} />

        <ReservationPreferencesPanel control={control} errors={errors} />
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="m-0 text-[10px]" style={{ color: "var(--text-muted)" }}>
          {settings
            ? "Changes are saved to your restaurant settings."
            : "No settings record exists yet. Saving will create the first record."}
        </p>

        <button
          type="submit"
          disabled={isSavingSettings}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-3.5 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
          style={{ background: "var(--accent)" }}
        >
          <Save size={15} />
          {isSavingSettings ? "Saving..." : "Save changes"}
        </button>
      </div>
    </form>
  );
}
