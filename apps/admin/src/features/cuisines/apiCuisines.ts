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
    { data: cuisineData, error: cuisineError },
    { data: categoryData, error: categoryError },
  ] = await Promise.all([
    supabase.from("cuisines").select("id, name").order("name"),
    supabase.from("categories").select("cuisineId"),
  ]);

  if (cuisineError) throw cuisineError;
  if (categoryError) throw categoryError;

  const cuisineRows = (cuisineData ?? []) as CuisineRow[];
  const categoryRows = (categoryData ?? []) as CategoryRow[];

  const categoryCounts = new Map<number, number>();

  for (const category of categoryRows) {
    if (category.cuisineId === null) continue;

    categoryCounts.set(
      category.cuisineId,
      (categoryCounts.get(category.cuisineId) ?? 0) + 1,
    );
  }

  return cuisineRows.map((cuisine) => ({
    id: cuisine.id,
    name: cuisine.name,
    categoryCount: categoryCounts.get(cuisine.id) ?? 0,
  }));
}

export async function createCuisine(input: CuisineInput): Promise<void> {
  const { error } = await supabase.from("cuisines").insert({
    name: input.name,
  });

  if (error) {
    if (error.code === "23505") {
      throw new Error("A cuisine with this name already exists.");
    }

    throw error;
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

    throw error;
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

    throw error;
  }
}
