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
