export type CheckoutFormValues = {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  orderNotes: string;
  payment: "cod" | "online";
};

export type DeliveryLocationSelection = {
  latitude: number;
  longitude: number;
  addressLine?: string;
  city?: string;
  formattedAddress?: string;
  isResolvingAddress?: boolean;
  addressError?: string;
};

export type DeliveryLocationCoordinates = {
  latitude: number;
  longitude: number;
};
