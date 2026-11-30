type MenuPaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export function MenuPagination({
  currentPage,
  totalPages,
  onPageChange,
}: MenuPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const compactPages: (number | "ellipsis")[] = [];

  for (let page = 1; page <= totalPages; page++) {
    if (
      page === 1 ||
      page === totalPages ||
      Math.abs(page - currentPage) <= 1
    ) {
      const previous = compactPages[compactPages.length - 1];

      if (typeof previous === "number" && page - previous > 1) {
        compactPages.push("ellipsis");
      }

      compactPages.push(page);
    }
  }

  const getPaginationButtonClasses = (isActive = false) =>
    `inline-flex h-9.5 min-w-9.5 cursor-pointer items-center justify-center rounded-full border px-3.25 text-[12px] transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-35 max-[600px]:h-9 max-[600px]:min-w-8.5 max-[600px]:px-2.25 max-[600px]:text-[11px] ${
      isActive
        ? "border-accent bg-accent font-semibold text-white"
        : "border-accent/25 bg-transparent font-medium text-[#b8b8b8] hover:enabled:border-accent hover:enabled:bg-accent/8 hover:enabled:text-accent"
    }`;

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-2 max-[600px]:mt-8 max-[600px]:flex-nowrap max-[600px]:gap-1.25">
      <button
        type="button"
        className={getPaginationButtonClasses()}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous
      </button>

      {/* Desktop pagination */}
      <div className="flex items-center justify-center gap-2 max-[600px]:hidden">
        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (page) => (
            <button
              key={page}
              type="button"
              className={getPaginationButtonClasses(currentPage === page)}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          ),
        )}
      </div>

      {/* Mobile compact pagination */}
      <div className="hidden items-center justify-center gap-1 max-[600px]:flex">
        {compactPages.map((page, index) =>
          page === "ellipsis" ? (
            <span
              key={`ellipsis-${index}`}
              className="flex min-w-5 items-center justify-center text-[12px] text-[#888888]"
            >
              …
            </span>
          ) : (
            <button
              key={page}
              type="button"
              className={getPaginationButtonClasses(currentPage === page)}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          ),
        )}
      </div>

      <button
        type="button"
        className={getPaginationButtonClasses()}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
}
