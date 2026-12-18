"use client";

import { useCheckoutForm } from "../hooks/useCheckoutForm";

import CheckoutHeader from "./CheckoutHeader";
import CheckoutRedirectOverlay from "./CheckoutRedirectOverlay";
import CheckoutEmptyState from "./CheckoutEmptyState";
import CheckoutDeliverySection from "./CheckoutDeliverySection";
import CheckoutContactDetails from "./CheckoutContactDetails";
import CheckoutPaymentSection from "./CheckoutPaymentSection";
import CheckoutSubmitSection from "./CheckoutSubmitSection";
import CheckoutOrderSummary from "./CheckoutOrderSummary";
import CheckoutSavedAddressSelector from "./CheckoutSavedAddressSelector";

import type { CustomerAddress } from "@/features/customers/api/apiCustomers";
import type { RestaurantSettings } from "@/features/settings/api/apiSettings";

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
  const checkout = useCheckoutForm({
    email,
    settings,
    addresses,
    customerAddress,
    customerCity,
  });

  if (checkout.isRedirecting) {
    return <CheckoutRedirectOverlay />;
  }

  if (!checkout.lines.length) {
    return <CheckoutEmptyState />;
  }

  return (
    <section className="mx-auto min-h-[65vh] w-[min(1160px,calc(100%-48px))] pt-18.75 pb-25 max-[700px]:w-[min(calc(100%-32px),560px)] max-[700px]:pt-13.75 max-[700px]:pb-17.5">
      <CheckoutHeader />

      <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(285px,0.75fr)] items-start gap-7 max-[950px]:grid-cols-[minmax(0,1.1fr)_minmax(255px,0.9fr)] max-[950px]:gap-4.5 max-[700px]:grid-cols-[minmax(0,1fr)] max-[700px]:gap-3.75">
        <form
          className="min-w-0 rounded-[14px] border border-white/8.5 bg-[linear-gradient(145deg,rgba(255,255,255,0.025),transparent_48%),var(--surface)] p-6 shadow-[0_14px_38px_rgba(0,0,0,0.15)] max-[950px]:p-4.75 max-[700px]:rounded-xl max-[700px]:p-4.25 max-[480px]:p-3.75"
          onSubmit={checkout.handleSubmit(checkout.onSubmit)}
          noValidate
        >
          <CheckoutSavedAddressSelector
            addresses={addresses}
            selectedAddressId={checkout.selectedAddressId}
            selectedAddressLabel={checkout.selectedAddressLabel}
            isOpen={checkout.addressDropdownOpen}
            dropdownRef={checkout.addressDropdownRef}
            onToggle={() => checkout.setAddressDropdownOpen((open) => !open)}
            onSelect={checkout.handleSavedAddressChange}
          />

          <CheckoutDeliverySection
            onLocationSelect={checkout.handleLocationSelect}
            selectedPosition={checkout.deliveryLocation}
          />

          <CheckoutContactDetails
            email={email}
            register={checkout.register}
            errors={checkout.errors}
          />

          <CheckoutPaymentSection register={checkout.register} />

          <div className="mb-5 rounded-lg border border-line bg-surface/60 px-3.5 py-3">
            <label className="flex cursor-pointer items-start gap-2.5">
              <input
                type="checkbox"
                checked={checkout.saveAddress}
                onChange={(event) =>
                  checkout.setSaveAddress(event.target.checked)
                }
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
            isSubmitting={checkout.isSubmitting}
            minimumOrderNotMet={checkout.minimumOrderNotMet}
            minimumOrderAmount={settings.minimumOrderAmount}
            subtotal={checkout.subtotal}
            submitError={checkout.submitError}
          />
        </form>

        <CheckoutOrderSummary
          lines={checkout.lines}
          subtotal={checkout.subtotal}
          tax={checkout.tax}
          discount={checkout.discount}
          total={checkout.total}
          settings={settings}
        />
      </div>
    </section>
  );
}
