import { createClient } from "../../data/supabase-client";

const supabase = createClient();

interface CuisineRow {
  id: number;
  name: string | null;
}

interface CategoryRow {
  cuisineId: number | null;
}

export interface Cuisine {
  id: number;
  name: string | null;
  categoryCount: number;
}

export interface CuisineInput {
  name: string;
}

export async function getCuisines(): Promise<Cuisine[]> {
  const [
    { data: cuisines, error: cuisineError },
    { data: categories, error: categoryError },
  ] = await Promise.all([
    supabase.from("cuisines").select("id, name").order("name"),
    supabase.from("categories").select("cuisineId"),
  ]);

  if (cuisineError) throw new Error(cuisineError.message);
  if (categoryError) throw new Error(categoryError.message);

  const categoryCounts = (categories as CategoryRow[]).reduce(
    (counts, { cuisineId }) => {
      if (cuisineId !== null) {
        counts.set(cuisineId, (counts.get(cuisineId) ?? 0) + 1);
      }

      return counts;
    },
    new Map<number, number>(),
  );

  return ((cuisines ?? []) as CuisineRow[]).map(({ id, name }) => ({
    id,
    name,
    categoryCount: categoryCounts.get(id) ?? 0,
  }));
}

export async function createCuisine({ name }: CuisineInput): Promise<void> {
  const { error } = await supabase.from("cuisines").insert({ name });

  if (error) {
    if (error.code === "23505") {
      throw new Error("A cuisine with this name already exists.");
    }

    throw new Error(error.message);
  }
}

export async function updateCuisine({
  id,
  name,
}: CuisineInput & { id: number }): Promise<void> {
  const { error } = await supabase
    .from("cuisines")
    .update({ name })
    .eq("id", id);

  if (error) {
    if (error.code === "23505") {
      throw new Error("A cuisine with this name already exists.");
    }

    throw new Error(error.message);
  }
}

export async function deleteCuisine(id: number): Promise<void> {
  const { error } = await supabase.from("cuisines").delete().eq("id", id);

  if (error) {
    if (error.code === "23503") {
      throw new Error(
        "This cuisine is assigned to one or more categories. Reassign those categories before deleting it.",
      );
    }

    throw new Error(error.message);
  }
}
