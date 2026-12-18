export const dietaryOptions = ["All", "Veg", "Non-veg"] as const;

export type DietaryFilter = (typeof dietaryOptions)[number];

export const menuSortOptions = [
  { value: "recommended", label: "Recommended" },
  { value: "popular", label: "Most Popular" },
  { value: "rated", label: "Top Rated" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "newest", label: "Newest First" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
] as const;

export type MenuSortOption = (typeof menuSortOptions)[number]["value"];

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
  created_at: string;
  averageRating: number;
  reviewCount: number;
  popularity: number;
  categories: {
    name: string;
    cuisines: {
      name: string;
    };
  } | null;
};
