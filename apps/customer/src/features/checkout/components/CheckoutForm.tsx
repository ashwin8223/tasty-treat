"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";

import { useClickOutside } from "@/components/hooks/useClickOutside";
import { createOrder } from "@/data/actions";
import type { CustomerAddress, RestaurantSettings } from "@/data/data-service";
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
  addresses: CustomerAddress[];
  customerAddress: string;
  customerCity: string;
};

export default function CheckoutForm({
  email,
  settings,
  addresses,
  customerAddress,
  customerCity,
}: CheckoutFormProps) {
  const { lines, subtotal } = useCart();
  const router = useRouter();

  const defaultAddress = addresses.find((address) => address.isDefault) ?? null;

  const initialAddress = defaultAddress?.address ?? customerAddress;
  const initialCity = defaultAddress?.city ?? customerCity;

  const [isRedirecting, setIsRedirecting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [addressDropdownOpen, setAddressDropdownOpen] = useState(false);
  const [saveAddress, setSaveAddress] = useState(false);

  const addressDropdownRef = useRef<HTMLDivElement>(null);

  const [selectedAddressId, setSelectedAddressId] = useState(
    defaultAddress ? String(defaultAddress.id) : "",
  );

  const [deliveryLocation, setDeliveryLocation] =
    useState<DeliveryLocationCoordinates | null>(() => {
      if (
        defaultAddress?.latitude == null ||
        defaultAddress.longitude == null
      ) {
        return null;
      }

      return {
        latitude: defaultAddress.latitude,
        longitude: defaultAddress.longitude,
      };
    });

  const closeAddressDropdown = useCallback(() => {
    setAddressDropdownOpen(false);
  }, []);

  useClickOutside(addressDropdownRef, closeAddressDropdown);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setAddressDropdownOpen(false);
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    defaultValues: {
      fullName: "",
      phone: "",
      city: initialCity,
      address: initialAddress,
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

  function handleSavedAddressChange(addressId: string) {
    setSelectedAddressId(addressId);
    setAddressDropdownOpen(false);

    if (!addressId) {
      setValue("city", customerCity, {
        shouldDirty: true,
        shouldValidate: true,
      });

      setValue("address", customerAddress, {
        shouldDirty: true,
        shouldValidate: true,
      });

      setDeliveryLocation(null);

      return;
    }

    const selectedAddress = addresses.find(
      (address) => String(address.id) === addressId,
    );

    if (!selectedAddress) return;

    setValue("city", selectedAddress.city ?? "", {
      shouldDirty: true,
      shouldValidate: true,
    });

    setValue("address", selectedAddress.address ?? "", {
      shouldDirty: true,
      shouldValidate: true,
    });

    if (
      selectedAddress.latitude !== null &&
      selectedAddress.longitude !== null
    ) {
      setDeliveryLocation({
        latitude: selectedAddress.latitude,
        longitude: selectedAddress.longitude,
      });
    } else {
      setDeliveryLocation(null);
    }
  }

  function handleLocationSelect(location: DeliveryLocationSelection) {
    setDeliveryLocation({
      latitude: location.latitude,
      longitude: location.longitude,
    });

    setSelectedAddressId("");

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
      formData.set("saveAddress", String(saveAddress));

      const result = await createOrderWithData(formData);

      if (!result?.success || !result.orderId) {
        throw new Error("Unable to confirm your order.");
      }

      // Address saving is optional. Its outcome must not affect
      // the successful order confirmation.
      if (saveAddress) {
        switch (result.addressSaveStatus) {
          case "saved":
            toast.success("Delivery address saved to your account.");
            break;

          case "duplicate":
            toast("This address is already saved.", {
              icon: "ℹ️",
            });
            break;

          case "limit_reached":
            toast("You've reached the maximum of 3 saved addresses.", {
              icon: "⚠️",
            });
            break;

          case "failed":
            toast.error(
              "Your order was placed, but we couldn't save your address.",
            );
            break;

          default:
            toast.error(
              "Your order was placed, but we couldn't confirm the address-saving result.",
            );
        }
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

  const selectedAddress = addresses.find(
    (address) => String(address.id) === selectedAddressId,
  );

  const selectedAddressLabel = selectedAddress
    ? `${selectedAddress.label || "Saved address"}${selectedAddress.isDefault ? " (Default)" : ""}`
    : "Enter a new address";

  return (
    <section className="mx-auto min-h-[65vh] w-[min(1160px,calc(100%-48px))] pt-18.75 pb-25 max-[700px]:w-[min(calc(100%-32px),560px)] max-[700px]:pt-13.75 max-[700px]:pb-17.5">
      <CheckoutHeader />

      <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(285px,0.75fr)] items-start gap-7 max-[950px]:grid-cols-[minmax(0,1.1fr)_minmax(255px,0.9fr)] max-[950px]:gap-4.5 max-[700px]:grid-cols-[minmax(0,1fr)] max-[700px]:gap-3.75">
        <form
          className="min-w-0 rounded-[14px] border border-white/8.5 bg-[linear-gradient(145deg,rgba(255,255,255,0.025),transparent_48%),var(--surface)] p-6 shadow-[0_14px_38px_rgba(0,0,0,0.15)] max-[950px]:p-4.75 max-[700px]:rounded-xl max-[700px]:p-4.25 max-[480px]:p-3.75"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          {addresses.length > 0 && (
            <div className="relative z-20 mb-5 w-full" ref={addressDropdownRef}>
              <label className="mb-2 block font-sans text-[12px] font-semibold text-foreground">
                Choose a saved address
              </label>

              <button
                type="button"
                className={`flex min-h-10.5 w-full cursor-pointer items-center justify-between gap-2.5 rounded-[7px] border bg-surface px-3.25 text-left text-[11px] text-foreground transition-colors duration-200 hover:border-accent/60 ${
                  addressDropdownOpen ? "border-accent/60" : "border-line"
                }`}
                onClick={() => setAddressDropdownOpen((open) => !open)}
                aria-expanded={addressDropdownOpen}
                aria-haspopup="listbox"
                aria-label="Choose a saved delivery address"
              >
                <span className="truncate">{selectedAddressLabel}</span>

                <svg
                  className={`shrink-0 text-accent transition-transform duration-200 ${
                    addressDropdownOpen ? "rotate-180" : ""
                  }`}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {addressDropdownOpen && (
                <div
                  className="scrollbar-tasty animate-dropdown-appear absolute top-[calc(100%+7px)] left-0 max-h-55 w-full overflow-x-hidden overflow-y-auto rounded-lg border border-accent/20 bg-surface p-1.25 shadow-[0_12px_30px_rgba(0,0,0,0.4)] max-md:max-h-47.5 max-[600px]:max-h-45 max-[700px]:top-auto max-[700px]:bottom-[calc(100%+7px)] max-[700px]:max-h-44"
                  role="listbox"
                  aria-label="Saved delivery addresses"
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={!selectedAddressId}
                    className={`flex min-h-8.5 w-full cursor-pointer items-center justify-between gap-2 rounded-[5px] border-0 px-2.5 py-1.75 text-left text-[11px] transition-colors duration-150 ${
                      !selectedAddressId
                        ? "bg-accent/13 font-bold text-accent"
                        : "bg-transparent text-[#b8bbb5] hover:bg-accent/10 hover:text-foreground"
                    }`}
                    onClick={() => handleSavedAddressChange("")}
                  >
                    <span>Enter a new address</span>

                    {!selectedAddressId && (
                      <span className="text-[12px] font-bold text-accent">
                        ✓
                      </span>
                    )}
                  </button>

                  {addresses.map((address) => {
                    const isSelected = selectedAddressId === String(address.id);

                    return (
                      <button
                        key={address.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={`flex min-h-8.5 w-full cursor-pointer items-center justify-between gap-2 rounded-[5px] border-0 px-2.5 py-1.75 text-left text-[11px] transition-colors duration-150 ${
                          isSelected
                            ? "bg-accent/13 font-bold text-accent"
                            : "bg-transparent text-[#b8bbb5] hover:bg-accent/10 hover:text-foreground"
                        }`}
                        onClick={() =>
                          handleSavedAddressChange(String(address.id))
                        }
                      >
                        <span className="min-w-0">
                          <span className="block truncate">
                            {address.label || "Saved address"}
                            {address.isDefault ? " (Default)" : ""}
                          </span>

                          {address.address && (
                            <span className="block truncate text-[9px] font-normal opacity-65">
                              {address.address}
                              {address.city ? `, ${address.city}` : ""}
                            </span>
                          )}
                        </span>

                        {isSelected && (
                          <span className="shrink-0 text-[12px] font-bold text-accent">
                            ✓
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          <CheckoutDeliverySection
            onLocationSelect={handleLocationSelect}
            selectedPosition={deliveryLocation}
          />

          <CheckoutContactDetails
            email={email}
            register={register}
            errors={errors}
          />

          <CheckoutPaymentSection register={register} />

          <div className="mb-5 rounded-lg border border-line bg-surface/60 px-3.5 py-3">
            <label className="flex cursor-pointer items-start gap-2.5">
              <input
                type="checkbox"
                checked={saveAddress}
                onChange={(event) => setSaveAddress(event.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-accent"
              />

              <span className="min-w-0">
                <span className="block text-[11px] font-semibold text-foreground">
                  Save this address to my account
                </span>

                <span className="mt-1 block text-[10px] leading-relaxed text-[#a6aaa3]">
                  Save your delivery address for faster checkout next time. You
                  can manage saved addresses from your account.
                </span>
              </span>
            </label>
          </div>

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
