import { createClient } from "@/data/supabase-client";
import { getSupabaseMutationError } from "@/lib/utils/supabaseErrors";
import type { Database } from "@/types/database.types";

type MenuItemRow = Pick<
  Database["public"]["Tables"]["menu"]["Row"],
  | "id"
  | "name"
  | "description"
  | "categoryId"
  | "price"
  | "ingredients"
  | "dietaryType"
  | "isAvailable"
  | "isFeatured"
  | "image"
>;

type CategoryRow = Pick<
  Database["public"]["Tables"]["categories"]["Row"],
  "id" | "name" | "cuisineId"
>;

type CuisineRow = Pick<
  Database["public"]["Tables"]["cuisines"]["Row"],
  "id" | "name"
>;

export type MenuCategoryOption = {
  id: number;
  name: string | null;
};

export type MenuItem = MenuItemRow & {
  categoryName: string | null;
  cuisineName: string | null;
};

export type MenuItemInput = {
  name: string;
  description: string | null;
  categoryId: number | null;
  price: number | null;
  ingredients: string | null;
  dietaryType: string | null;
  isAvailable: boolean;
  isFeatured: boolean;
  image: string | null;
};

export type UpdateMenuItemInput = {
  id: number;
  updates: Partial<MenuItemInput>;
};

export type MenuData = {
  items: MenuItem[];
  categories: MenuCategoryOption[];
};

export async function getMenuItems(): Promise<MenuData> {
  const supabase = createClient();

  const [menuResult, categoriesResult, cuisinesResult] = await Promise.all([
    supabase
      .from("menu")
      .select(
        "id, name, description, categoryId, price, ingredients, dietaryType, isAvailable, isFeatured, image",
      )
      .order("name"),

    supabase.from("categories").select("id, name, cuisineId").order("name"),

    supabase.from("cuisines").select("id, name").order("name"),
  ]);

  if (menuResult.error) {
    throw new Error(menuResult.error.message);
  }

  if (categoriesResult.error) {
    throw new Error(categoriesResult.error.message);
  }

  if (cuisinesResult.error) {
    throw new Error(cuisinesResult.error.message);
  }

  const menuRows: MenuItemRow[] = menuResult.data ?? [];
  const categoryRows: CategoryRow[] = categoriesResult.data ?? [];
  const cuisineRows: CuisineRow[] = cuisinesResult.data ?? [];

  const categoryMap = new Map(
    categoryRows.map((category) => [category.id, category]),
  );

  const cuisineMap = new Map(
    cuisineRows.map((cuisine) => [cuisine.id, cuisine.name]),
  );

  const items: MenuItem[] = menuRows.map((item) => {
    const category =
      item.categoryId !== null ? categoryMap.get(item.categoryId) : undefined;

    return {
      ...item,
      categoryName: category?.name ?? null,
      cuisineName:
        category?.cuisineId !== null && category?.cuisineId !== undefined
          ? (cuisineMap.get(category.cuisineId) ?? null)
          : null,
    };
  });

  return {
    items,
    categories: categoryRows.map(({ id, name }) => ({ id, name })),
  };
}

export async function createMenuItem(
  input: MenuItemInput,
): Promise<MenuItemRow> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("menu")
    .insert(input)
    .select(
      "id, name, description, categoryId, price, ingredients, dietaryType, isAvailable, isFeatured, image",
    )
    .single();

  if (error) {
    throw getSupabaseMutationError(error, "create", "menu items");
  }

  return data;
}

export async function updateMenuItem({
  id,
  updates,
}: UpdateMenuItemInput): Promise<MenuItemRow> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("menu")
    .update(updates)
    .eq("id", id)
    .select(
      "id, name, description, categoryId, price, ingredients, dietaryType, isAvailable, isFeatured, image",
    )
    .maybeSingle();

  if (error) {
    throw getSupabaseMutationError(error, "update", "menu items");
  }

  if (!data) {
    throw new Error(
      "This menu item could not be updated. Your account may not have permission to make this change, or the item may no longer exist.",
    );
  }

  return data;
}

export async function deleteMenuItem(id: number): Promise<void> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("menu")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    if (error.code === "23503") {
      throw new Error(
        "This menu item is already referenced by an order and cannot be deleted.",
      );
    }

    throw getSupabaseMutationError(error, "delete", "menu items");
  }

  if (!data) {
    throw new Error("Demo Mode is read-only. You cannot delete menu items.");
  }
}
