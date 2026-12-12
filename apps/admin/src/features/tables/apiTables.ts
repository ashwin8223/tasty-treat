import type { QueryData } from "@supabase/supabase-js";

import { createClient } from "@/data/supabase-client";
import { getSupabaseMutationError } from "@/lib/utils/supabaseErrors";

const TABLE_COLUMNS = "id, tableNumber, capacity, location, isAvailable";

function getTablesQuery() {
  const supabase = createClient();

  return supabase
    .from("tables")
    .select(TABLE_COLUMNS)
    .order("tableNumber", { ascending: true });
}

export type TableRecord = QueryData<ReturnType<typeof getTablesQuery>>[number];

export type TableInput = {
  tableNumber: number;
  capacity: number;
  location: string | null;
  isAvailable: boolean;
};

export type UpdateTableInput = {
  id: number;
  updates: Partial<TableInput>;
};

export async function getTables(): Promise<TableRecord[]> {
  const { data, error } = await getTablesQuery();

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function createTable(input: TableInput): Promise<TableRecord> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("tables")
    .insert(input)
    .select(TABLE_COLUMNS)
    .single();

  if (error) {
    if (error.code === "23505") {
      throw new Error(
        `Table number ${input.tableNumber} already exists. Please choose another number.`,
      );
    }

    throw getSupabaseMutationError(error, "create", "tables");
  }

  return data;
}

export async function updateTable({
  id,
  updates,
}: UpdateTableInput): Promise<TableRecord> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("tables")
    .update(updates)
    .eq("id", id)
    .select(TABLE_COLUMNS)
    .maybeSingle();

  if (error) {
    if (error.code === "23505") {
      throw new Error(
        "That table number is already in use. Please choose another number.",
      );
    }

    throw getSupabaseMutationError(error, "update", "tables");
  }

  if (!data) {
    throw new Error("Table not found. It may have already been deleted.");
  }

  return data;
}

export async function deleteTable(id: number): Promise<void> {
  const supabase = createClient();

  const { error } = await supabase.from("tables").delete().eq("id", id);

  if (error) {
    if (error.code === "23503") {
      throw new Error(
        "This table is linked to an existing reservation and cannot be deleted.",
      );
    }

    throw getSupabaseMutationError(error, "delete", "tables");
  }
}
