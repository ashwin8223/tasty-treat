"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";

import { useClickOutside } from "@/components/hooks/useClickOutside";
import { createOrder } from "@/features/checkout/actions/checkout-actions";
import type { CustomerAddress } from "@/features/customers/api/apiCustomers";
import type { RestaurantSettings } from "@/features/settings/api/apiSettings";
import { useCart } from "@/features/cart/providers/CartProvider";

import type {
  CheckoutFormValues,
  DeliveryLocationCoordinates,
  DeliveryLocationSelection,
} from "../types/checkout";

type UseCheckoutFormProps = {
  email: string;
  settings: RestaurantSettings;
  addresses: CustomerAddress[];
  customerAddress: string;
  customerCity: string;
};

export function useCheckoutForm({
  email,
  settings,
  addresses,
  customerAddress,
  customerCity,
}: UseCheckoutFormProps) {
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

  const selectedAddress = addresses.find(
    (address) => String(address.id) === selectedAddressId,
  );

  const selectedAddressLabel = selectedAddress
    ? `${selectedAddress.label || "Saved address"}${selectedAddress.isDefault ? " (Default)" : ""}`
    : "Enter a new address";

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

      // Address saving is optional and must not affect successful order confirmation.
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

  return {
    lines,
    subtotal,
    register,
    errors,
    isSubmitting,
    handleSubmit,
    onSubmit,
    isRedirecting,
    submitError,
    addressDropdownOpen,
    setAddressDropdownOpen,
    addressDropdownRef,
    saveAddress,
    setSaveAddress,
    selectedAddressId,
    selectedAddressLabel,
    deliveryLocation,
    handleSavedAddressChange,
    handleLocationSelect,
    tax,
    discount,
    total,
    minimumOrderNotMet,
  };
}
