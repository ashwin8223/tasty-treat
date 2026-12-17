export const dietaryOptions = ["All", "Veg", "Non-veg"] as const;

export type DietaryFilter = (typeof dietaryOptions)[number];

export type MenuItem = {
  id: number;
  name: string;
  price: number;
  ingredients: string | null;
  description: string | null;
  image: string | null;
  dietaryType: string;
  isFeatured: boolean;
  isAvailable: boolean;
  averageRating: number;
  reviewCount: number;
  categories: {
    name: string;
    cuisines: {
      name: string;
    };
  } | null;
};
