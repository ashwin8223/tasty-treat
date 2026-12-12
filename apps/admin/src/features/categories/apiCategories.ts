import { createClient } from "@/data/supabase-client";
import { getSupabaseMutationError } from "@/lib/utils/supabaseErrors";

export type Category = {
  id: number;
  name: string | null;
  cuisineId: number | null;
  cuisineName: string | null;
  itemCount: number;
};

export type CuisineOption = {
  id: number;
  name: string | null;
};

export type CategoryInput = {
  name: string;
  cuisineId: number | null;
};

type CategoryRecord = Pick<Category, "id" | "name" | "cuisineId">;

type CategoriesResult = {
  categories: Category[];
  cuisines: CuisineOption[];
};

export async function getCategories(): Promise<CategoriesResult> {
  const supabase = createClient();

  const [
    { data: categories, error: categoryError },
    { data: cuisines, error: cuisineError },
    { data: menuItems, error: menuError },
  ] = await Promise.all([
    supabase.from("categories").select("id, name, cuisineId").order("name"),
    supabase.from("cuisines").select("id, name").order("name"),
    supabase.from("menu").select("categoryId"),
  ]);

  if (categoryError) throw new Error(categoryError.message);
  if (cuisineError) throw new Error(cuisineError.message);
  if (menuError) throw new Error(menuError.message);

  const cuisineNames = new Map(
    (cuisines ?? []).map(({ id, name }) => [id, name]),
  );

  const itemCounts = (menuItems ?? []).reduce((counts, { categoryId }) => {
    if (categoryId !== null) {
      counts.set(categoryId, (counts.get(categoryId) ?? 0) + 1);
    }

    return counts;
  }, new Map<number, number>());

  return {
    categories: (categories ?? []).map((category) => ({
      ...category,
      cuisineName:
        category.cuisineId === null
          ? null
          : (cuisineNames.get(category.cuisineId) ?? null),
      itemCount: itemCounts.get(category.id) ?? 0,
    })),
    cuisines: cuisines ?? [],
  };
}

export async function createCategory({
  name,
  cuisineId,
}: CategoryInput): Promise<CategoryRecord> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("categories")
    .insert({ name, cuisineId })
    .select("id, name, cuisineId")
    .single();

  if (error) {
    if (error.code === "23505") {
      throw new Error("A category with this name already exists.");
    }

    throw getSupabaseMutationError(error, "create", "categories");
  }

  return data;
}

export async function updateCategory({
  id,
  name,
  cuisineId,
}: CategoryInput & { id: number }): Promise<CategoryRecord> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("categories")
    .update({ name, cuisineId })
    .eq("id", id)
    .select("id, name, cuisineId")
    .single();

  if (error) {
    if (error.code === "23505") {
      throw new Error("A category with this name already exists.");
    }

    throw getSupabaseMutationError(error, "update", "categories");
  }

  return data;
}

export async function deleteCategory(id: number): Promise<void> {
  const supabase = createClient();

  const { error } = await supabase.from("categories").delete().eq("id", id);

  if (error) {
    if (error.code === "23503") {
      throw new Error(
        "This category is assigned to menu items. Reassign those items before deleting it.",
      );
    }

    throw getSupabaseMutationError(error, "delete", "categories");
  }
}
