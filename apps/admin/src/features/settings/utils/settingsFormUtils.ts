import type { SettingsInput, SettingsRecord } from "../api/apiSettings";
import type { SettingsFormValues } from "../types";

export const EMPTY_SETTINGS: SettingsFormValues = {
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

export function toFormValues(
  settings: SettingsRecord | null,
): SettingsFormValues {
  if (!settings) return { ...EMPTY_SETTINGS };

  return {
    openingTime: formatTime(settings.openingTime),
    closingTime: formatTime(settings.closingTime),
    deliveryFee: formatNumber(settings.deliveryFee),
    minimumOrderAmount: formatNumber(settings.minimumOrderAmount),
    taxRate: formatNumber(settings.taxRate),
    reservationDuration: formatNumber(settings.reservationDuration),
  };
}

export function toSettingsInput(values: SettingsFormValues): SettingsInput {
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
