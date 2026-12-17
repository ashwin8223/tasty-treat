import type { RestaurantSettings } from "@/features/settings/api/apiSettings";
import type { CartLine } from "@/features/cart/types/cart";

type CheckoutOrderSummaryProps = {
  lines: CartLine[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  settings: RestaurantSettings;
};

export default function CheckoutOrderSummary({
  lines,
  subtotal,
  tax,
  discount,
  total,
  settings,
}: CheckoutOrderSummaryProps) {
  return (
    <aside className="sticky top-26 flex min-w-0 flex-col gap-0 rounded-[14px] border border-white/8.5 bg-[linear-gradient(145deg,rgba(255,255,255,0.025),transparent_48%),var(--surface)] p-5.5 shadow-[0_14px_38px_rgba(0,0,0,0.15)] max-[950px]:p-4.5 max-[700px]:static max-[700px]:rounded-xl max-[700px]:p-4.25 max-[480px]:p-3.75">
      <div className="mb-3.25 flex items-center justify-between gap-3 border-b border-line pb-3">
        <h2 className="m-0 font-sans text-[17px] leading-[1.3] font-bold tracking-[-0.035em] text-foreground">
          Your order
        </h2>

        <span className="rounded-full border border-line bg-white/2.5 px-2.25 py-1.25 text-[10px] text-muted">
          {lines.length} items
        </span>
      </div>

      <div className="mb-3.25 flex flex-col gap-0 border-b border-line pt-0.75 pb-3">
        {lines.map(({ item, quantity }) => (
          <div
            className="flex items-center justify-between gap-3.5 py-2.5"
            key={item.id}
          >
            <div className="flex min-w-0 flex-1 flex-col gap-1.25">
              <span className="wrap-break-word text-[12px] leading-normal font-semibold text-foreground">
                {item.name}
              </span>

              <span className="text-[10px] text-muted">Qty: {quantity}</span>
            </div>

            <strong className="shrink-0 text-[12px] font-semibold whitespace-nowrap text-foreground">
              ${(item.price * quantity).toFixed(2)}
            </strong>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2.75 border-b border-line pb-3.5">
        <div className="flex items-center justify-between gap-3 text-[11px] text-muted">
          <span>Subtotal</span>
          <strong className="text-[11px] font-medium text-[#d4d7d0]">
            ${subtotal.toFixed(2)}
          </strong>
        </div>

        <div className="flex items-center justify-between gap-3 text-[11px] text-muted">
          <span>Delivery</span>
          <strong className="text-[11px] font-medium text-[#d4d7d0]">
            ${settings.deliveryFee.toFixed(2)}
          </strong>
        </div>

        <div className="flex items-center justify-between gap-3 text-[11px] text-muted">
          <span>Tax</span>
          <strong className="text-[11px] font-medium text-[#d4d7d0]">
            ${tax.toFixed(2)}
          </strong>
        </div>

        {discount > 0 && (
          <div className="flex items-center justify-between gap-3 text-[11px] text-[#65bd87]">
            <span>Discount</span>
            <strong className="text-[11px] font-medium text-[#65bd87]">
              -${discount.toFixed(2)}
            </strong>
          </div>
        )}
      </div>

      <div className="mt-3.75 flex items-center justify-between gap-3 text-[13px] font-semibold text-foreground">
        <span>Total</span>

        <strong className="text-[24px] font-bold tracking-[-0.03em] text-accent">
          ${total.toFixed(2)}
        </strong>
      </div>
    </aside>
  );
}
