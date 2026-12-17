"use client";

import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { toast } from "react-hot-toast";

import { getCartPricingSettings } from "@/features/checkout/actions/checkout-actions";

import type { CartPricingSettings } from "../types/cart";

import CartHeader from "./CartHeader";
import CartSkeleton from "./CartSkeleton";
import CartEmptyState from "./CartEmptyState";
import CartItemList from "./CartItemList";
import CartOrderSummary from "./CartOrderSummary";
import { useCart } from "../providers/CartProvider";

export default function CartClient() {
  const { lines, subtotal, updateQuantity, removeItem, isHydrated } = useCart();

  const [settings, setSettings] = useState<CartPricingSettings | null>(null);

  const [settingsError, setSettingsError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadPricingSettings() {
      try {
        const result = await getCartPricingSettings();

        if (isMounted) {
          setSettings(result);
        }
      } catch (error) {
        console.error("Cart pricing settings could not be loaded:", error);

        if (isMounted) {
          setSettingsError("Pricing information could not be loaded.");
        }
      }
    }

    loadPricingSettings();

    return () => {
      isMounted = false;
    };
  }, []);

  const tax = settings
    ? Math.round((subtotal * settings.taxRate + Number.EPSILON) * 100) / 100
    : 0;

  const discount = 0;

  const total = settings
    ? Math.round(
        (subtotal + settings.deliveryFee + tax - discount + Number.EPSILON) *
          100,
      ) / 100
    : subtotal;

  const minimumOrderNotMet =
    settings !== null && subtotal < settings.minimumOrderAmount;

  const checkoutUnavailable = !settings || !!settingsError;

  function handleCheckoutClick(event: MouseEvent<HTMLAnchorElement>) {
    if (checkoutUnavailable) {
      event.preventDefault();

      toast.error(
        settingsError ||
          "Pricing information is still loading. Please try again.",
      );

      return;
    }

    if (minimumOrderNotMet && settings) {
      event.preventDefault();

      const remaining = (settings.minimumOrderAmount - subtotal).toFixed(2);

      toast.error(
        `Minimum order amount is $${settings.minimumOrderAmount.toFixed(2)}. Add $${remaining} more to continue.`,
      );
    }
  }

  return (
    <section className="mx-auto min-h-[65vh] w-[min(1160px,calc(100%-48px))] pt-18.75 pb-25 max-[700px]:w-[min(calc(100%-32px),560px)] max-[700px]:pt-13.75 max-[700px]:pb-17.5">
      <CartHeader />

      {!isHydrated ? (
        <CartSkeleton />
      ) : !lines.length ? (
        <CartEmptyState />
      ) : (
        <div className="grid grid-cols-[1.5fr_0.8fr] items-start gap-11.25 max-[700px]:grid-cols-1 max-[700px]:gap-7.5">
          <CartItemList
            lines={lines}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeItem}
          />

          <CartOrderSummary
            subtotal={subtotal}
            total={total}
            settings={settings}
            settingsError={settingsError}
            checkoutUnavailable={checkoutUnavailable}
            onCheckoutClick={handleCheckoutClick}
          />
        </div>
      )}
    </section>
  );
}
