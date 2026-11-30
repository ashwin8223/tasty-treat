import Link from "next/link";

export default function CheckoutEmptyState() {
  return (
    <section className="mx-auto min-h-[65vh] w-[min(1160px,calc(100%-48px))] pt-18.75 pb-25 max-[700px]:w-[min(calc(100%-32px),560px)] max-[700px]:pt-13.75 max-[700px]:pb-17.5">
      <div className="flex min-h-72.5 flex-col items-center justify-center rounded-xl border border-dashed border-line px-5 py-10 text-center">
        <h2 className="my-2.5 text-[24px] tracking-[-0.04em]">
          Nothing to check out yet.
        </h2>

        <Link
          className="mt-2 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-transparent bg-accent px-5.25 text-[13px] font-bold text-[#17130f] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent-hover"
          href="/menu"
        >
          Browse the menu
        </Link>
      </div>
    </section>
  );
}
