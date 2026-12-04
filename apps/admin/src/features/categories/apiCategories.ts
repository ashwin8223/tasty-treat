import { createClient } from "../../data/supabase-client";

export interface Category {
  id: number;
  name: string | null;
  cuisineId: number | null;
  cuisineName: string | null;
  itemCount: number;
}

export interface CuisineOption {
  id: number;
  name: string | null;
}

export interface CategoryInput {
  name: string;
  cuisineId: number | null;
}

interface CategoryRow {
  id: number;
  name: string | null;
  cuisineId: number | null;
}

interface CuisineRow {
  id: number;
  name: string | null;
}

interface MenuCategoryRow {
  categoryId: number | null;
}

export async function getCategories(): Promise<{
  categories: Category[];
  cuisines: CuisineOption[];
}> {
  const supabase = createClient();

  const [
    { data: categoryData, error: categoryError },
    { data: cuisineData, error: cuisineError },
    { data: menuData, error: menuError },
  ] = await Promise.all([
    supabase.from("categories").select("id, name, cuisineId").order("name"),

    supabase.from("cuisines").select("id, name").order("name"),

    supabase.from("menu").select("categoryId"),
  ]);

  if (categoryError) throw new Error(categoryError.message);
  if (cuisineError) throw new Error(cuisineError.message);
  if (menuError) throw new Error(menuError.message);

  const categoryRows = (categoryData ?? []) as CategoryRow[];
  const cuisineRows = (cuisineData ?? []) as CuisineRow[];
  const menuRows = (menuData ?? []) as MenuCategoryRow[];

  const cuisineMap = new Map<number, string | null>(
    cuisineRows.map((cuisine) => [cuisine.id, cuisine.name]),
  );

  const itemCountMap = new Map<number, number>();

  for (const item of menuRows) {
    if (item.categoryId === null) continue;

    itemCountMap.set(
      item.categoryId,
      (itemCountMap.get(item.categoryId) ?? 0) + 1,
    );
  }

  const categories: Category[] = categoryRows.map((category) => ({
    ...category,
    cuisineName:
      category.cuisineId === null
        ? null
        : (cuisineMap.get(category.cuisineId) ?? null),
    itemCount: itemCountMap.get(category.id) ?? 0,
  }));

  return {
    categories,
    cuisines: cuisineRows,
  };
}

export async function createCategory({ name, cuisineId }: CategoryInput) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("categories")
    .insert({
      name,
      cuisineId,
    })
    .select("id, name, cuisineId")
    .single();

  if (error) throw new Error(error.message);

  return data;
}

export async function updateCategory({
  id,
  name,
  cuisineId,
}: CategoryInput & { id: number }) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("categories")
    .update({
      name,
      cuisineId,
    })
    .eq("id", id)
    .select("id, name, cuisineId")
    .single();

  if (error) throw new Error(error.message);

  return data;
}

export async function deleteCategory(id: number) {
  const supabase = createClient();

  const { error } = await supabase.from("categories").delete().eq("id", id);

  if (error) {
    if (error.code === "23503") {
      throw new Error(
        "This category is assigned to menu items. Reassign those items before deleting it.",
      );
    }

    throw new Error(error.message);
  }
}
