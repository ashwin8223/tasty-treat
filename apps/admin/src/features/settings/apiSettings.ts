import { createClient } from "../../data/supabase-client";

const supabase = createClient();

export interface SettingsRecord {
  id: number;
  openingTime: string | null;
  closingTime: string | null;
  deliveryFee: number | null;
  minimumOrderAmount: number | null;
  taxRate: number | null;
  reservationDuration: number | null;
}

export interface SettingsInput {
  openingTime: string | null;
  closingTime: string | null;
  deliveryFee: number | null;
  minimumOrderAmount: number | null;
  taxRate: number | null;
  reservationDuration: number | null;
}

export interface SaveSettingsInput {
  id: number | null;
  values: SettingsInput;
}

const SETTINGS_COLUMNS =
  "id, openingTime, closingTime, deliveryFee, minimumOrderAmount, taxRate, reservationDuration";

export async function getSettings(): Promise<SettingsRecord | null> {
  const { data, error } = await supabase
    .from("settings")
    .select(SETTINGS_COLUMNS)
    .order("id", { ascending: true })
    .limit(2);

  if (error) {
    throw new Error(error.message);
  }

  const records = (data ?? []) as SettingsRecord[];

  if (records.length > 1) {
    throw new Error(
      "Multiple Settings records were found. Please resolve the duplicate records before editing restaurant settings.",
    );
  }

  return records[0] ?? null;
}

export async function saveSettings({
  id,
  values,
}: SaveSettingsInput): Promise<SettingsRecord> {
  if (id !== null) {
    const { data, error } = await supabase
      .from("settings")
      .update(values)
      .eq("id", id)
      .select(SETTINGS_COLUMNS)
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data as SettingsRecord;
  }

  const { data, error } = await supabase
    .from("settings")
    .insert(values)
    .select(SETTINGS_COLUMNS)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as SettingsRecord;
}
