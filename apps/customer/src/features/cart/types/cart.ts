export type CartItemData = {
  id: number;
  name: string;
  description: string | null;
  price: number;
  image?: string | null;
};

export type CartLine = {
  item: CartItemData;
  quantity: number;
};

export type CartPricingSettings = {
  deliveryFee: number;
  minimumOrderAmount: number;
  taxRate: number;
};
