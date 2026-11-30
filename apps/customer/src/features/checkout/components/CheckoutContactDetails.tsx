import type { FieldErrors, UseFormRegister } from "react-hook-form";

import type { CheckoutFormValues } from "../types/checkout";

type CheckoutContactDetailsProps = {
  email: string;
  register: UseFormRegister<CheckoutFormValues>;
  errors: FieldErrors<CheckoutFormValues>;
};

export default function CheckoutContactDetails({
  email,
  register,
  errors,
}: CheckoutContactDetailsProps) {
  return (
    <>
      <div className="mt-5.5 mb-3.25 flex items-center gap-3.5 max-[700px]:mt-5.25">
        <div>
          <h2 className="m-0 font-sans text-[17px] leading-[1.3] font-bold tracking-[-0.035em] text-foreground">
            Contact details
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3.75 max-[700px]:grid-cols-[minmax(0,1fr)] max-[700px]:gap-3.25">
        <label className="flex flex-col gap-1.75 text-[11px] font-semibold text-[#d9dbd5]">
          Full name *
          <input
            {...register("fullName", {
              required: "Please enter your full name.",
              validate: (value) =>
                value.trim().length >= 2 || "Please enter a valid name.",
            })}
            placeholder="Your name"
            aria-invalid={!!errors.fullName}
            className="min-h-11.25 w-full rounded-lg border border-white/11 bg-input-bg px-3.25 py-2.75 text-[12px] text-foreground outline-none transition-[border-color,background-color,box-shadow] duration-180 placeholder:text-[#737a71] focus:border-accent/80 focus:bg-[#171917] focus:shadow-[0_0_0_3px_rgba(232,117,50,0.1)] aria-invalid:border-[#ef6b5b] max-[480px]:min-h-10.75"
          />
          {errors.fullName && (
            <span className="mt-1.5 block text-[12px] leading-[1.4] text-[#ef6b5b]">
              {errors.fullName.message}
            </span>
          )}
        </label>

        <label className="flex flex-col gap-1.75 text-[11px] font-semibold text-[#d9dbd5]">
          Email
          <input
            type="email"
            value={email}
            disabled
            aria-readonly="true"
            className="min-h-11.25 w-full rounded-lg border border-white/11 bg-input-bg px-3.25 py-2.75 text-[12px] text-foreground outline-none transition-[border-color,background-color,box-shadow] duration-180 placeholder:text-[#737a71] focus:border-accent/80 focus:bg-[#171917] focus:shadow-[0_0_0_3px_rgba(232,117,50,0.1)] aria-invalid:border-[#ef6b5b] max-[480px]:min-h-10.75 disabled:cursor-not-allowed disabled:border-line disabled:bg-surface-2 disabled:text-muted disabled:opacity-85 disabled:[-webkit-text-fill-color:var(--muted)]"
          />
        </label>

        <label className="flex flex-col gap-1.75 text-[11px] font-semibold text-[#d9dbd5]">
          Phone *
          <input
            {...register("phone", {
              required: "Please enter your phone number.",
              validate: (value) => {
                const digits = value.replace(/\D/g, "");

                return (
                  (digits.length >= 7 && digits.length <= 15) ||
                  "Please enter a valid phone number."
                );
              },
            })}
            type="tel"
            placeholder="Phone number"
            aria-invalid={!!errors.phone}
            className="min-h-11.25 w-full rounded-lg border border-white/11 bg-input-bg px-3.25 py-2.75 text-[12px] text-foreground outline-none transition-[border-color,background-color,box-shadow] duration-180 placeholder:text-[#737a71] focus:border-accent/80 focus:bg-[#171917] focus:shadow-[0_0_0_3px_rgba(232,117,50,0.1)] aria-invalid:border-[#ef6b5b] max-[480px]:min-h-10.75"
          />
          {errors.phone && (
            <span className="mt-1.5 block text-[12px] leading-[1.4] text-[#ef6b5b]">
              {errors.phone.message}
            </span>
          )}
        </label>

        <label className="flex flex-col gap-1.75 text-[11px] font-semibold text-[#d9dbd5]">
          City *
          <input
            {...register("city", {
              required: "Please enter your city.",
              validate: (value) =>
                value.trim().length > 0 || "Please enter your city.",
            })}
            placeholder="City"
            aria-invalid={!!errors.city}
            className="min-h-11.25 w-full rounded-lg border border-white/11 bg-input-bg px-3.25 py-2.75 text-[12px] text-foreground outline-none transition-[border-color,background-color,box-shadow] duration-180 placeholder:text-[#737a71] focus:border-accent/80 focus:bg-[#171917] focus:shadow-[0_0_0_3px_rgba(232,117,50,0.1)] aria-invalid:border-[#ef6b5b] max-[480px]:min-h-10.75"
          />
          {errors.city && (
            <span className="mt-1.5 block text-[12px] leading-[1.4] text-[#ef6b5b]">
              {errors.city.message}
            </span>
          )}
        </label>

        <label className="col-span-full flex flex-col gap-1.75 text-[11px] font-semibold text-[#d9dbd5] max-[700px]:col-auto">
          Delivery address *
          <textarea
            {...register("address", {
              required: "Please enter your delivery address.",
              validate: (value) =>
                value.trim().length > 0 ||
                "Please enter your delivery address.",
            })}
            rows={3}
            placeholder="Street, building, apartment..."
            aria-invalid={!!errors.address}
            className="w-full rounded-lg border border-white/11 bg-input-bg px-3.25 py-2.75 text-[12px] text-foreground outline-none transition-[border-color,background-color,box-shadow] duration-180 placeholder:text-[#737a71] focus:border-accent/80 focus:bg-[#171917] focus:shadow-[0_0_0_3px_rgba(232,117,50,0.1)] aria-invalid:border-[#ef6b5b] min-h-22 resize-y max-[480px]:min-h-20.5"
          />
          {errors.address && (
            <span className="mt-1.5 block text-[12px] leading-[1.4] text-[#ef6b5b]">
              {errors.address.message}
            </span>
          )}
        </label>

        <label className="col-span-full flex flex-col gap-1.75 text-[11px] font-semibold text-[#d9dbd5] max-[700px]:col-auto">
          Delivery instructions (optional)
          <textarea
            {...register("orderNotes")}
            rows={3}
            placeholder="Anything we should know?"
            className="w-full rounded-lg border border-white/11 bg-input-bg px-3.25 py-2.75 text-[12px] text-foreground outline-none transition-[border-color,background-color,box-shadow] duration-180 placeholder:text-[#737a71] focus:border-accent/80 focus:bg-[#171917] focus:shadow-[0_0_0_3px_rgba(232,117,50,0.1)] min-h-22 resize-y max-[480px]:min-h-20.5"
          />
        </label>
      </div>
    </>
  );
}
