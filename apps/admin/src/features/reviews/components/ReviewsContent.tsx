"use client";

import { MessageSquare } from "lucide-react";

import { Panel } from "@/components/ui/Panel";

import { ReviewCard } from "./ReviewCard";
import { ReviewDetails } from "./ReviewDetails";
import { ReviewsFilters } from "./ReviewsFilters";
import { ReviewsPagination } from "./ReviewsPagination";
import { ReviewsSummary } from "./ReviewsSummary";

import type { useReviewsPage } from "../hooks/useReviewsPage";
import type { AdminReview } from "../types/review";

type ReviewsContentProps = Pick<
  ReturnType<typeof useReviewsPage>,
  | "reviews"
  | "overview"
  | "filteredReviews"
  | "sortedReviews"
  | "paginatedReviews"
  | "search"
  | "visibilityFilter"
  | "ratingFilter"
  | "sortOption"
  | "currentPage"
  | "totalPages"
  | "pageSize"
  | "isReadOnly"
  | "isFetching"
  | "selectedReview"
  | "handleSearchChange"
  | "handleVisibilityFilterChange"
  | "handleRatingFilterChange"
  | "handleSortChange"
  | "handlePageChange"
  | "handlePageSizeChange"
  | "handleSelectReview"
  | "handleCloseReview"
> & {
  isUpdating: boolean;
  onRefresh: () => void;
  onToggleVisibility: (review: AdminReview) => void;
};

export function ReviewsContent({
  reviews,
  overview,
  filteredReviews,
  sortedReviews,
  paginatedReviews,
  search,
  visibilityFilter,
  ratingFilter,
  sortOption,
  currentPage,
  totalPages,
  pageSize,
  isReadOnly,
  isFetching,
  selectedReview,
  handleSearchChange,
  handleVisibilityFilterChange,
  handleRatingFilterChange,
  handleSortChange,
  handlePageChange,
  handlePageSizeChange,
  handleSelectReview,
  handleCloseReview,
  isUpdating,
  onRefresh,
  onToggleVisibility,
}: ReviewsContentProps) {
  return (
    <div className="space-y-5">
      <div className={selectedReview ? "hidden xl:block" : "block"}>
        {overview && <ReviewsSummary overview={overview} />}

        <ReviewsFilters
          search={search}
          visibilityFilter={visibilityFilter}
          ratingFilter={ratingFilter}
          sortOption={sortOption}
          totalReviews={filteredReviews.length}
          isFetching={isFetching}
          onRefresh={onRefresh}
          onSearchChange={handleSearchChange}
          onVisibilityFilterChange={handleVisibilityFilterChange}
          onRatingFilterChange={handleRatingFilterChange}
          onSortChange={handleSortChange}
        />
      </div>

      <div className="grid min-w-0 grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(300px,0.85fr)]">
        <div className={selectedReview ? "hidden xl:block" : "block"}>
          <Panel
            title="Customer reviews"
            description={`${filteredReviews.length.toLocaleString()} matching reviews`}
          >
            <div className="space-y-3 p-4">
              {paginatedReviews.length > 0 ? (
                paginatedReviews.map((review) => (
                  <ReviewCard
                    key={review.id}
                    review={review}
                    isSelected={selectedReview?.id === review.id}
                    onSelect={handleSelectReview}
                  />
                ))
              ) : (
                <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
                  <MessageSquare
                    size={25}
                    style={{ color: "var(--text-muted)" }}
                  />

                  <p className="mb-0 mt-3 text-xs font-semibold">
                    No reviews found
                  </p>

                  <p
                    className="mb-0 mt-1 text-[10px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {reviews.length === 0
                      ? "There are no customer reviews yet."
                      : "Try adjusting your search or filters."}
                  </p>
                </div>
              )}
            </div>

            {sortedReviews.length > 0 && (
              <ReviewsPagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={sortedReviews.length}
                pageSize={pageSize}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
              />
            )}
          </Panel>
        </div>

        <div
          className={
            selectedReview
              ? "block xl:sticky xl:top-5"
              : "hidden xl:sticky xl:top-5 xl:block"
          }
        >
          <ReviewDetails
            review={selectedReview}
            isReadOnly={isReadOnly}
            isUpdating={isUpdating}
            onToggleVisibility={onToggleVisibility}
            onBack={handleCloseReview}
          />
        </div>
      </div>
    </div>
  );
}
