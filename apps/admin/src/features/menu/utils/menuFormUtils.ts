import type { MenuItem } from "../api/apiMenu";
import type { MenuFormValues } from "../types";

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
