import { createClient } from "../../data/supabase-client";

const supabase = createClient();

interface MenuItemRow {
  id: number;
  name: string | null;
  description: string | null;
  categoryId: number | null;
  price: number | null;
  ingredients: string | null;
  dietaryType: string | null;
  isAvailable: boolean | null;
  isFeatured: boolean | null;
  image: string | null;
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

export interface MenuCategoryOption {
  id: number;
  name: string | null;
}

export interface MenuItem extends MenuItemRow {
  categoryName: string | null;
  cuisineName: string | null;
}

export interface MenuItemInput {
  name: string;
  description: string | null;
  categoryId: number | null;
  price: number | null;
  ingredients: string | null;
  dietaryType: string | null;
  isAvailable: boolean;
  isFeatured: boolean;
  image: string | null;
}

export interface UpdateMenuItemInput {
  id: number;
  updates: Partial<MenuItemInput>;
}

export interface MenuData {
  items: MenuItem[];
  categories: MenuCategoryOption[];
}

export async function getMenuItems(): Promise<MenuData> {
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

  const menuRows = (menuResult.data ?? []) as MenuItemRow[];
  const categoryRows = (categoriesResult.data ?? []) as CategoryRow[];
  const cuisineRows = (cuisinesResult.data ?? []) as CuisineRow[];

  const categoryMap = new Map(
    categoryRows.map((category) => [category.id, category]),
  );

  const cuisineMap = new Map(
    cuisineRows.map((cuisine) => [cuisine.id, cuisine.name]),
  );

  const items: MenuItem[] = menuRows.map((item) => {
    const category = item.categoryId
      ? categoryMap.get(item.categoryId)
      : undefined;

    return {
      ...item,
      categoryName: category?.name ?? null,
      cuisineName: category?.cuisineId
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
  const { data, error } = await supabase
    .from("menu")
    .insert(input)
    .select(
      "id, name, description, categoryId, price, ingredients, dietaryType, isAvailable, isFeatured, image",
    )
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as MenuItemRow;
}

export async function updateMenuItem({
  id,
  updates,
}: UpdateMenuItemInput): Promise<MenuItemRow> {
  const { data, error } = await supabase
    .from("menu")
    .update(updates)
    .eq("id", id)
    .select(
      "id, name, description, categoryId, price, ingredients, dietaryType, isAvailable, isFeatured, image",
    )
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as MenuItemRow;
}

export async function deleteMenuItem(id: number): Promise<void> {
  const { error } = await supabase.from("menu").delete().eq("id", id);

  if (error) {
    if (error.code === "23503") {
      throw new Error(
        "This menu item is already referenced by an order and cannot be deleted.",
      );
    }

    throw new Error(error.message);
  }
}
