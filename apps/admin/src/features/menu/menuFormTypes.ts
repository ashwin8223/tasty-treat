import type { MenuItem } from "./apiMenu";

export type DietaryType = "Veg" | "Non-Veg" | "";

export type MenuFormValues = {
  name: string;
  description: string;
  categoryId: string;
  price: string;
  ingredients: string;
  dietaryType: DietaryType;
  isAvailable: boolean;
  isFeatured: boolean;
};

export function getDefaultValues(item: MenuItem | null): MenuFormValues {
  return {
    name: item?.name ?? "",
    description: item?.description ?? "",
    categoryId: item?.categoryId?.toString() ?? "",
    price: item?.price?.toString() ?? "",
    ingredients: item?.ingredients ?? "",
    dietaryType:
      item?.dietaryType === "Veg" || item?.dietaryType === "Non-Veg"
        ? item.dietaryType
        : "",
    isAvailable: item?.isAvailable ?? true,
    isFeatured: item?.isFeatured ?? false,
  };
}
