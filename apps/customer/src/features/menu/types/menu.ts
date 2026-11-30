export const dietaryOptions = ["All", "Veg", "Non-veg"] as const;

export type DietaryFilter = (typeof dietaryOptions)[number];
