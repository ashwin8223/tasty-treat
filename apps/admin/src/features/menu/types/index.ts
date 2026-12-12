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
