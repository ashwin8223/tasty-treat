import type { QueryData } from "@supabase/supabase-js";

import { createClient } from "@/data/supabase-client";

const SETTINGS_COLUMNS =
  "id, openingTime, closingTime, deliveryFee, minimumOrderAmount, taxRate, reservationDuration";

function getSettingsQuery() {
  const supabase = createClient();

  return supabase
    .from("settings")
    .select(SETTINGS_COLUMNS)
    .order("id", { ascending: true })
    .limit(2);
}

export type SettingsRecord = QueryData<
  ReturnType<typeof getSettingsQuery>
>[number];

export type SettingsInput = Omit<SettingsRecord, "id">;

export type SaveSettingsInput = {
  id: number | null;
  values: SettingsInput;
};

export async function getSettings(): Promise<SettingsRecord | null> {
  const { data, error } = await getSettingsQuery();

  if (error) {
    throw new Error(error.message);
  }

  const records = data ?? [];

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
  const supabase = createClient();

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

    return data;
  }

  const { data, error } = await supabase
    .from("settings")
    .insert(values)
    .select(SETTINGS_COLUMNS)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
