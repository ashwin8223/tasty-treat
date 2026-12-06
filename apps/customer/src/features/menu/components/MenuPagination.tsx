type MenuPaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

type PaginationPage = number | "ellipsis";

export function MenuPagination({
  currentPage,
  totalPages,
  onPageChange,
}: MenuPaginationProps) {
  if (totalPages <= 1) return null;

  const compactPages = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  )
    .filter(
      (page) =>
        page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1,
    )
    .reduce<PaginationPage[]>((pages, page) => {
      const previousPage = pages.at(-1);

      if (typeof previousPage === "number" && page - previousPage > 1) {
        pages.push("ellipsis");
      }

      pages.push(page);
      return pages;
    }, []);

  const getButtonClasses = (isActive = false) =>
    `inline-flex h-9.5 min-w-9.5 cursor-pointer items-center justify-center rounded-full border px-3.25 text-[12px] transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-35 max-[600px]:h-9 max-[600px]:min-w-8.5 max-[600px]:px-2.25 max-[600px]:text-[11px] ${
      isActive
        ? "border-accent bg-accent font-semibold text-white"
        : "border-accent/25 bg-transparent font-medium text-[#b8b8b8] hover:enabled:border-accent hover:enabled:bg-accent/8 hover:enabled:text-accent"
    }`;

  const renderPageButton = (page: number) => (
    <button
      key={page}
      type="button"
      className={getButtonClasses(currentPage === page)}
      onClick={() => onPageChange(page)}
    >
      {page}
    </button>
  );

  const renderCompactPage = (page: PaginationPage, index: number) =>
    page === "ellipsis" ? (
      <span
        key={`ellipsis-${index}`}
        className="flex min-w-5 items-center justify-center text-[12px] text-[#888888]"
      >
        …
      </span>
    ) : (
      renderPageButton(page)
    );

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-2 max-[600px]:mt-8 max-[600px]:flex-nowrap max-[600px]:gap-1.25">
      <button
        type="button"
        className={getButtonClasses()}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous
      </button>

      <div className="flex items-center justify-center gap-2 max-[600px]:hidden">
        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          renderPageButton,
        )}
      </div>

      <div className="hidden items-center justify-center gap-1 max-[600px]:flex">
        {compactPages.map(renderCompactPage)}
      </div>

      <button
        type="button"
        className={getButtonClasses()}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
}
