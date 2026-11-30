import { LoaderCircle } from "lucide-react";

type CheckoutSubmitSectionProps = {
  isSubmitting: boolean;
  minimumOrderNotMet: boolean;
  minimumOrderAmount: number;
  subtotal: number;
  submitError: string;
};

export default function CheckoutSubmitSection({
  isSubmitting,
  minimumOrderNotMet,
  minimumOrderAmount,
  subtotal,
  submitError,
}: CheckoutSubmitSectionProps) {
  return (
    <>
      <button
        className="mt-3.75 inline-flex min-h-12.5 w-full items-center justify-center gap-2.5 rounded-[9px] border border-transparent bg-accent px-5.25 text-[12px] font-bold text-[#17130f] shadow-[0_7px_18px_rgba(232,117,50,0.14)] transition-[transform,background-color] duration-200 hover:enabled:-translate-y-0.5 hover:enabled:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70 max-[480px]:min-h-12"
        type="submit"
        disabled={isSubmitting || minimumOrderNotMet}
      >
        {isSubmitting ? (
          <>
            <LoaderCircle
              size={16}
              className="animate-spin motion-reduce:animate-none"
            />
            Placing order...
          </>
        ) : (
          "Place order"
        )}
      </button>

      {minimumOrderNotMet && (
        <p
          className="mt-2.5 text-[9px] leading-[1.6] text-[#858b82]"
          role="alert"
        >
          Minimum order amount is ${minimumOrderAmount.toFixed(2)}. Add $
          {(minimumOrderAmount - subtotal).toFixed(2)} more to continue.
        </p>
      )}

      {submitError && (
        <p
          className="mt-1.5 block text-[12px] leading-[1.4] text-[#ef6b5b]"
          role="alert"
        >
          {submitError}
        </p>
      )}

      <p className="mt-2.5 text-[9px] leading-[1.6] text-[#858b82]">
        Demo checkout only. No payment is collected.
      </p>
    </>
  );
}
