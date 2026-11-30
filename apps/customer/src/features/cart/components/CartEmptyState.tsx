import Link from "next/link";

export default function CartEmptyState() {
  return (
    <div className="flex min-h-72.5 flex-col items-center justify-center rounded-xl border border-dashed border-line px-5 py-10 text-center">
      <h2 className="my-2.5 text-[24px] tracking-[-0.04em]">
        Your cart is looking a little empty.
      </h2>

      <p className="mb-5 max-w-115 text-[12px] leading-[1.8] text-muted">
        Find something delicious on the menu.
      </p>

      <Link
        className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-transparent bg-accent px-5.25 text-[13px] font-bold text-[#17130f] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent-hover"
        href="/menu"
      >
        Explore the menu
      </Link>
    </div>
  );
}
