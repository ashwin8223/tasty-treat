import type { UseFormRegister } from "react-hook-form";

import type { CheckoutFormValues } from "../types/checkout";

type CheckoutPaymentSectionProps = {
  register: UseFormRegister<CheckoutFormValues>;
};

export default function CheckoutPaymentSection({
  register,
}: CheckoutPaymentSectionProps) {
  return (
    <>
      <div className="mt-5.75 mb-2.5 flex items-center gap-3.5 max-[700px]:mb-2.75">
        <div>
          <h2 className="m-0 font-sans text-[17px] leading-[1.3] font-bold tracking-[-0.035em] text-foreground">
            Payment
          </h2>
        </div>
      </div>

      <label className="my-2 flex min-h-11.75 cursor-pointer flex-row items-center gap-2.5 rounded-[9px] border border-line bg-white/[0.018] px-3.25 py-2.75 text-[11px] font-semibold text-[#e2e3de] transition-colors duration-180 has-[input:checked]:border-accent/55 has-[input:checked]:bg-accent/7.5">
        <input
          {...register("payment")}
          type="radio"
          value="cod"
          className="m-0 h-4 w-4 accent-accent"
        />
        Cash on delivery
      </label>

      <label className="my-2 flex min-h-11.75 cursor-pointer flex-row items-center gap-2.5 rounded-[9px] border border-line bg-white/[0.018] px-3.25 py-2.75 text-[11px] font-semibold text-[#e2e3de] transition-colors duration-180 has-[input:checked]:border-accent/55 has-[input:checked]:bg-accent/7.5">
        <input
          {...register("payment")}
          type="radio"
          value="online"
          className="m-0 h-4 w-4 accent-accent"
        />
        Pay online (demo)
      </label>
    </>
  );
}
