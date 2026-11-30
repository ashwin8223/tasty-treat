"use client";

import dynamic from "next/dynamic";

import type { DeliveryLocationSelection } from "../types/checkout";

type DeliveryLocationPickerProps = {
  onLocationSelect: (location: DeliveryLocationSelection) => void;
};

const DeliveryLocationPicker = dynamic<DeliveryLocationPickerProps>(
  () => import("./DeliveryLocationPicker"),
  {
    ssr: false,
  },
);

type CheckoutDeliverySectionProps = {
  onLocationSelect: (location: DeliveryLocationSelection) => void;
};

export default function CheckoutDeliverySection({
  onLocationSelect,
}: CheckoutDeliverySectionProps) {
  return (
    <div className="mb-6 w-full min-w-0 max-[700px]:mb-5">
      <DeliveryLocationPicker onLocationSelect={onLocationSelect} />
    </div>
  );
}
