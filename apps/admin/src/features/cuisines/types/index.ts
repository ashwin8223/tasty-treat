export type Cuisine = {
  id: number;
  name: string | null;
  categoryCount: number;
};

export type CuisineInput = {
  name: string;
};

export type CuisineFormValues = {
  name: string;
};
