"use client";

import dynamic from "next/dynamic";

import type { DeliveryLocationSelection } from "../types/checkout";

type Position = {
  latitude: number;
  longitude: number;
};

type DeliveryLocationPickerProps = {
  onLocationSelect: (location: DeliveryLocationSelection) => void;
  selectedPosition?: Position | null;
};

const DeliveryLocationPicker = dynamic<DeliveryLocationPickerProps>(
  () => import("./DeliveryLocationPicker"),
  {
    ssr: false,
  },
);

type CheckoutDeliverySectionProps = {
  onLocationSelect: (location: DeliveryLocationSelection) => void;
  selectedPosition?: Position | null;
};

export default function CheckoutDeliverySection({
  onLocationSelect,
  selectedPosition,
}: CheckoutDeliverySectionProps) {
  return (
    <div className="mb-6 w-full min-w-0 max-[700px]:mb-5">
      <DeliveryLocationPicker
        onLocationSelect={onLocationSelect}
        selectedPosition={selectedPosition}
      />
    </div>
  );
}
