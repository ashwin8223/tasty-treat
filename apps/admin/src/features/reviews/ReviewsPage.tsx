"use client";

import { XCircle } from "lucide-react";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { PageHeading } from "@/components/ui/PageHeading";

import { ReviewsContent } from "./components/ReviewsContent";
import { useReviewsPage } from "./hooks/useReviewsPage";
import { useUpdateReviewVisibility } from "./hooks/useUpdateReviewVisibility";

export function ReviewsPage() {
  const reviewsPage = useReviewsPage();
  const visibilityMutation = useUpdateReviewVisibility();

  const { isLoading, isError, error, refetch, isReadOnly } = reviewsPage;

  function handleToggleVisibility(
    review: (typeof reviewsPage.reviews)[number],
  ) {
    visibilityMutation.mutate({
      id: review.id,
      isVisible: !review.isVisible,
    });
  }

  return (
    <div className="min-w-0">
      <PageHeading
        title="Review management"
        description="Monitor customer feedback, review ratings and menu item experiences."
      />

      {isLoading ? (
        <div
          className="flex min-h-80 items-center justify-center rounded-xl border"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <LoadingSpinner size="lg" label="Loading reviews..." />
        </div>
      ) : isError ? (
        <div
          role="alert"
          className="flex flex-col items-center justify-center rounded-xl border px-5 py-12 text-center"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <XCircle size={25} style={{ color: "var(--danger, #dc2626)" }} />

          <p className="mb-0 mt-3 text-xs font-semibold">
            Unable to load reviews
          </p>

          <p
            className="mb-0 mt-1 text-[10px]"
            style={{ color: "var(--text-muted)" }}
          >
            {error instanceof Error
              ? error.message
              : "Something went wrong while fetching reviews."}
          </p>

          <button
            type="button"
            className="mt-4 rounded-lg px-4 py-2 text-xs font-bold text-white"
            style={{ background: "var(--accent)" }}
            onClick={() => void refetch()}
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          {isReadOnly && (
            <div
              className="mb-5 rounded-lg border px-4 py-3 text-xs"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
                color: "var(--text-secondary)",
              }}
            >
              Demo Mode · Customer reviews are available in read-only mode.
            </div>
          )}

          <ReviewsContent
            {...reviewsPage}
            isUpdating={visibilityMutation.isPending}
            onRefresh={() => void refetch()}
            onToggleVisibility={handleToggleVisibility}
          />
        </>
      )}
    </div>
  );
}
