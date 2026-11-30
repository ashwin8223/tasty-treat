export function MenuEmptyState() {
  return (
    <div className="flex min-h-72.5 flex-col items-center justify-center rounded-xl border border-dashed border-line px-5 py-10 text-center">
      <h3 className="my-2.5 text-[24px] tracking-[-0.04em]">No dishes found</h3>

      <p className="mb-5 max-w-115 text-[12px] leading-[1.8] text-muted">
        Try another search, cuisine, category or dietary preference.
      </p>
    </div>
  );
}
