"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { createOrder } from "@/data/actions";
import type { RestaurantSettings } from "@/data/data-service";
import { useCart } from "@/features/cart/providers/CartProvider";

import CheckoutHeader from "./CheckoutHeader";
import CheckoutRedirectOverlay from "./CheckoutRedirectOverlay";
import CheckoutEmptyState from "./CheckoutEmptyState";
import CheckoutDeliverySection from "./CheckoutDeliverySection";
import CheckoutContactDetails from "./CheckoutContactDetails";
import CheckoutPaymentSection from "./CheckoutPaymentSection";
import CheckoutSubmitSection from "./CheckoutSubmitSection";
import CheckoutOrderSummary from "./CheckoutOrderSummary";

import type {
  CheckoutFormValues,
  DeliveryLocationCoordinates,
  DeliveryLocationSelection,
} from "../types/checkout";

type CheckoutFormProps = {
  email: string;
  settings: RestaurantSettings;
};

export default function CheckoutForm({ email, settings }: CheckoutFormProps) {
  const { lines, subtotal } = useCart();
  const router = useRouter();

  const [isRedirecting, setIsRedirecting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [deliveryLocation, setDeliveryLocation] =
    useState<DeliveryLocationCoordinates | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    defaultValues: {
      fullName: "",
      phone: "",
      city: "",
      address: "",
      orderNotes: "",
      payment: "cod",
    },
  });

  const orderData = {
    items: lines.map(({ item, quantity }) => ({
      id: item.id,
      quantity,
    })),
  };

  const createOrderWithData = createOrder.bind(null, orderData);

  const tax =
    Math.round((subtotal * settings.taxRate + Number.EPSILON) * 100) / 100;

  const discount = 0;

  const total =
    Math.round(
      (subtotal + settings.deliveryFee + tax - discount + Number.EPSILON) * 100,
    ) / 100;

  const minimumOrderNotMet = subtotal < settings.minimumOrderAmount;

  function handleLocationSelect(location: DeliveryLocationSelection) {
    setDeliveryLocation({
      latitude: location.latitude,
      longitude: location.longitude,
    });

    if (location.isResolvingAddress) return;

    if (location.city) {
      setValue("city", location.city, {
        shouldDirty: true,
        shouldValidate: true,
      });
    }

    if (location.addressLine) {
      setValue("address", location.addressLine, {
        shouldDirty: true,
        shouldValidate: true,
      });
    }
  }

  async function onSubmit(values: CheckoutFormValues) {
    if (minimumOrderNotMet) return;

    try {
      setSubmitError("");

      const formData = new FormData();

      formData.set("fullName", values.fullName.trim());
      formData.set("email", email);
      formData.set("phone", values.phone.trim());
      formData.set("city", values.city.trim());
      formData.set("address", values.address.trim());
      formData.set("orderNotes", values.orderNotes.trim());
      formData.set("payment", values.payment);

      formData.set("latitude", deliveryLocation?.latitude.toString() ?? "");
      formData.set("longitude", deliveryLocation?.longitude.toString() ?? "");

      const result = await createOrderWithData(formData);

      if (!result?.success || !result.orderId) {
        throw new Error("Unable to confirm your order.");
      }

      setIsRedirecting(true);

      router.push(`/checkout/success?orderId=${result.orderId}`);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong while placing your order.",
      );
    }
  }

  if (isRedirecting) {
    return <CheckoutRedirectOverlay />;
  }

  if (!lines.length) {
    return <CheckoutEmptyState />;
  }

  return (
    <section className="mx-auto min-h-[65vh] w-[min(1160px,calc(100%-48px))] pt-18.75 pb-25 max-[700px]:w-[min(calc(100%-32px),560px)] max-[700px]:pt-13.75 max-[700px]:pb-17.5">
      <CheckoutHeader />

      <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(285px,0.75fr)] items-start gap-7 max-[950px]:grid-cols-[minmax(0,1.1fr)_minmax(255px,0.9fr)] max-[950px]:gap-4.5 max-[700px]:grid-cols-[minmax(0,1fr)] max-[700px]:gap-3.75">
        <form
          className="min-w-0 rounded-[14px] border border-white/8.5 bg-[linear-gradient(145deg,rgba(255,255,255,0.025),transparent_48%),var(--surface)] p-6 shadow-[0_14px_38px_rgba(0,0,0,0.15)] max-[950px]:p-4.75 max-[700px]:rounded-xl max-[700px]:p-4.25 max-[480px]:p-3.75"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <CheckoutDeliverySection onLocationSelect={handleLocationSelect} />

          <CheckoutContactDetails
            email={email}
            register={register}
            errors={errors}
          />

          <CheckoutPaymentSection register={register} />

          <CheckoutSubmitSection
            isSubmitting={isSubmitting}
            minimumOrderNotMet={minimumOrderNotMet}
            minimumOrderAmount={settings.minimumOrderAmount}
            subtotal={subtotal}
            submitError={submitError}
          />
        </form>

        <CheckoutOrderSummary
          lines={lines}
          subtotal={subtotal}
          tax={tax}
          discount={discount}
          total={total}
          settings={settings}
        />
      </div>
    </section>
  );
}
