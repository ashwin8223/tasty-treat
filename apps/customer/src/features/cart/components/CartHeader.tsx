export default function CartHeader() {
  return (
    <>
      <span className="inline-flex items-center gap-2 text-[10px] font-extrabold tracking-[0.16em] text-accent">
        YOUR ORDER
      </span>

      <h1 className="mt-3 mb-8.75 text-[clamp(42px,6vw,66px)] tracking-[-0.07em]">
        Your cart<span className="text-accent">.</span>
      </h1>
    </>
  );
}
