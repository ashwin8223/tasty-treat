export default function CartSkeleton() {
  return (
    <div className="grid grid-cols-[1.5fr_0.8fr] items-start gap-11.25 max-[700px]:grid-cols-1 max-[700px]:gap-7.5">
      <div className="animate-pulse border-t border-line">
        {Array.from({ length: 2 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-4.25 border-b border-line py-4.5 max-[700px]:flex-wrap"
          >
            <div className="h-20.5 w-23 shrink-0 rounded-lg bg-surface-2" />

            <div className="flex flex-1 flex-col gap-2 max-[700px]:min-w-[calc(100%-120px)]">
              <div className="h-4 w-36 rounded bg-surface-2" />
              <div className="h-3 w-full max-w-52 rounded bg-surface-2" />
              <div className="h-3 w-16 rounded bg-surface-2" />
            </div>

            <div className="h-9 w-24 rounded-full bg-surface-2 max-[700px]:ml-27" />

            <div className="h-4 w-4 rounded bg-surface-2 max-[700px]:ml-auto" />
          </div>
        ))}
      </div>

      <aside className="animate-pulse rounded-xl border border-line bg-surface p-7.5 max-[700px]:static max-[700px]:p-5">
        <div className="h-6 w-40 rounded bg-surface-2" />

        <div className="my-5 flex justify-between gap-3">
          <div className="h-3 w-16 rounded bg-surface-2" />
          <div className="h-3 w-20 rounded bg-surface-2" />
        </div>

        <div className="h-3 w-full rounded bg-surface-2" />

        <div className="my-5 flex justify-between gap-3 border-t border-line pt-4">
          <div className="h-4 w-24 rounded bg-surface-2" />
          <div className="h-5 w-20 rounded bg-accent/15" />
        </div>

        <div className="h-12 w-full rounded-lg bg-accent/15" />

        <div className="mt-5 h-3 w-24 rounded bg-surface-2" />
      </aside>
    </div>
  );
}
