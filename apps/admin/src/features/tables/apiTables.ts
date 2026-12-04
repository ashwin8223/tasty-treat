import { createClient } from "../../data/supabase-client";

const supabase = createClient();

export interface TableRecord {
  id: number;
  tableNumber: number | null;
  capacity: number | null;
  location: string | null;
  isAvailable: boolean | null;
}

export interface TableInput {
  tableNumber: number;
  capacity: number;
  location: string | null;
  isAvailable: boolean;
}

export interface UpdateTableInput {
  id: number;
  updates: Partial<TableInput>;
}

const TABLE_COLUMNS = "id, tableNumber, capacity, location, isAvailable";

export async function getTables(): Promise<TableRecord[]> {
  const { data, error } = await supabase
    .from("tables")
    .select(TABLE_COLUMNS)
    .order("tableNumber", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as TableRecord[];
}

export async function createTable(input: TableInput): Promise<TableRecord> {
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

    throw new Error(error.message);
  }

  return data as TableRecord;
}

export async function updateTable({
  id,
  updates,
}: UpdateTableInput): Promise<TableRecord> {
  const { data, error } = await supabase
    .from("tables")
    .update(updates)
    .eq("id", id)
    .select(TABLE_COLUMNS)
    .single();

  if (error) {
    if (error.code === "23505") {
      throw new Error(
        "That table number is already in use. Please choose another number.",
      );
    }

    throw new Error(error.message);
  }

  return data as TableRecord;
}

export async function deleteTable(id: number): Promise<void> {
  const { error } = await supabase.from("tables").delete().eq("id", id);

  if (error) {
    if (error.code === "23503") {
      throw new Error(
        "This table is linked to an existing reservation and cannot be deleted.",
      );
    }

    throw new Error(error.message);
  }
}
