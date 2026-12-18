import { RefreshCw } from "lucide-react";

import { SearchInput } from "@/components/ui/SearchInput";
import { Select } from "@/components/ui/Select";

import type {
  ReviewRatingFilter,
  ReviewSortOption,
  ReviewVisibilityFilter,
} from "../types/review";

type ReviewsFiltersProps = {
  search: string;
  visibilityFilter: ReviewVisibilityFilter;
  ratingFilter: ReviewRatingFilter;
  sortOption: ReviewSortOption;
  totalReviews: number;
  isFetching: boolean;
  onRefresh: () => void;
  onSearchChange: (value: string) => void;
  onVisibilityFilterChange: (value: ReviewVisibilityFilter) => void;
  onRatingFilterChange: (value: ReviewRatingFilter) => void;
  onSortChange: (value: ReviewSortOption) => void;
};

const visibilityOptions = [
  { value: "all", label: "All visibility" },
  { value: "published", label: "Published" },
  { value: "hidden", label: "Hidden" },
] as const;

const ratingOptions = [
  { value: "all", label: "All ratings" },
  { value: "5", label: "5 stars" },
  { value: "4", label: "4 stars" },
  { value: "3", label: "3 stars" },
  { value: "2", label: "2 stars" },
  { value: "1", label: "1 star" },
] as const;

const sortOptions = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "highest", label: "Highest rating" },
  { value: "lowest", label: "Lowest rating" },
] as const;

export function ReviewsFilters({
  search,
  visibilityFilter,
  ratingFilter,
  sortOption,
  totalReviews,
  isFetching,
  onRefresh,
  onSearchChange,
  onVisibilityFilterChange,
  onRatingFilterChange,
  onSortChange,
}: ReviewsFiltersProps) {
  const selectedRating = ratingFilter === "all" ? "all" : String(ratingFilter);

  function handleRatingChange(value: string) {
    if (value === "all") {
      onRatingFilterChange("all");
      return;
    }

    const rating = Number(value);

    if (rating >= 1 && rating <= 5) {
      onRatingFilterChange(rating as ReviewRatingFilter);
    }
  }

  return (
    <div
      className="flex flex-col justify-between gap-3 border-b p-4 sm:p-5"
      style={{ borderColor: "var(--border)" }}
    >
      <div>
        <h3 className="m-0 text-sm font-bold">All reviews</h3>

        <p
          className="mb-0 mt-1 text-[10px]"
          style={{ color: "var(--text-muted)" }}
        >
          {totalReviews.toLocaleString()} matching reviews
        </p>
      </div>

      <div className="flex min-w-0 flex-col gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <div className="min-w-0 flex-1">
            <SearchInput
              value={search}
              onChange={onSearchChange}
              placeholder="Search customer, dish or review..."
            />
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={isFetching}
            title="Refresh reviews"
            aria-label="Refresh reviews"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border disabled:opacity-50"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
            }}
          >
            <RefreshCw size={15} className={isFetching ? "animate-spin" : ""} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <Select
            value={visibilityFilter}
            options={visibilityOptions}
            onChange={onVisibilityFilterChange}
            ariaLabel="Filter reviews by visibility"
            className="w-full"
          />

          <Select
            value={selectedRating}
            options={ratingOptions}
            onChange={handleRatingChange}
            ariaLabel="Filter reviews by rating"
            className="w-full"
          />

          <Select
            value={sortOption}
            options={sortOptions}
            onChange={onSortChange}
            ariaLabel="Sort reviews"
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}
