"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { LoaderCircle, Star, X } from "lucide-react";

import { useMenuReviews } from "@/features/menu/hooks/useMenuReviews";
import { MenuReviewList } from "./MenuReviewList";
import { MenuReviewForm } from "./MenuReviewForm";

type MenuReviewsDialogProps = {
  menuItemId: number;
  menuItemName: string;
  averageRating?: number;
  reviewCount?: number;
  onClose: () => void;
};

export function MenuReviewsDialog({
  menuItemId,
  menuItemName,
  averageRating,
  reviewCount,
  onClose,
}: MenuReviewsDialogProps) {
  const {
    reviews,
    reviewableOrders,
    isAuthenticated,
    isLoading,
    isLoadingOrders,
    isSubmitting,
    error,
    submissionError,
    loadReviews,
    loadReviewableOrders,
    submitReview,
  } = useMenuReviews(menuItemId);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const displayedReviewCount = reviewCount ?? reviews.length;

  const displayedAverageRating =
    averageRating ??
    (reviews.length > 0
      ? reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      : 0);

  // Load eligible orders when the dialog opens.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadReviewableOrders();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [loadReviewableOrders]);

  // Manage modal focus, keyboard navigation and background scrolling.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocusedElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusableElements =
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );

      const visibleElements = Array.from(focusableElements ?? []).filter(
        (element) => element.getClientRects().length > 0,
      );

      if (visibleElements.length === 0) {
        event.preventDefault();
        dialogRef.current?.focus();
        return;
      }

      const firstElement = visibleElements[0];
      const lastElement = visibleElements[visibleElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocusedElement?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="menu-reviews-title"
        tabIndex={-1}
        className="flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-(--border) bg-(--surface) shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-(--border) p-6">
          <div>
            <span className="text-[10px] font-bold tracking-[0.16em] text-accent uppercase">
              Customer reviews
            </span>

            <h2
              id="menu-reviews-title"
              className="mt-1 text-xl font-bold tracking-tight"
            >
              {menuItemName}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {isLoading && averageRating === undefined ? (
                <span className="text-xs text-(--muted)">
                  Loading review summary...
                </span>
              ) : displayedReviewCount > 0 ? (
                <>
                  <div className="flex items-center gap-1.5">
                    <Star
                      size={16}
                      className="fill-accent text-accent"
                      aria-hidden="true"
                    />

                    <span className="text-sm font-bold">
                      {displayedAverageRating.toFixed(1)}
                    </span>
                  </div>

                  <span className="text-xs text-(--muted)">
                    {displayedReviewCount}{" "}
                    {displayedReviewCount === 1 ? "review" : "reviews"}
                  </span>
                </>
              ) : (
                <span className="text-xs text-(--muted)">No reviews yet</span>
              )}
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close reviews"
            className="rounded-lg p-2 text-(--muted) transition-colors hover:bg-(--border) hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
          >
            <X size={19} />
          </button>
        </div>

        <div className="scrollbar-tasty overflow-y-auto p-6">
          {!isLoading && !error && (
            <section>
              <h3 className="text-base font-bold">Write a review</h3>

              <p className="mt-1 text-xs text-(--muted)">
                Share your experience with this dish.
              </p>

              {isLoadingOrders ? (
                <div className="mt-5 flex items-center gap-2 text-xs text-(--muted)">
                  <LoaderCircle
                    size={16}
                    className="animate-spin motion-reduce:animate-none"
                  />
                  Checking your review eligibility...
                </div>
              ) : submissionError ? (
                <div className="mt-4 rounded-lg border border-red-500/20 bg-red-500/5 p-4">
                  <p className="text-xs text-red-500">{submissionError}</p>

                  <button
                    type="button"
                    onClick={() => void loadReviewableOrders()}
                    className="mt-3 text-xs font-semibold text-accent hover:underline"
                  >
                    Try again
                  </button>
                </div>
              ) : !isAuthenticated ? (
                <div className="mt-4 rounded-lg border border-(--border) bg-(--background) p-4">
                  <p className="text-xs text-(--muted)">
                    Please sign in to check your orders and submit a review.
                  </p>

                  <Link
                    href="/login"
                    className="mt-3 inline-flex rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    Sign in
                  </Link>
                </div>
              ) : (
                <div className="mt-5">
                  <MenuReviewForm
                    menuItemId={menuItemId}
                    orders={reviewableOrders}
                    isAuthenticated={isAuthenticated}
                    isLoadingOrders={isLoadingOrders}
                    isSubmitting={isSubmitting}
                    error={submissionError}
                    onLoadOrders={loadReviewableOrders}
                    onSubmit={submitReview}
                  />
                </div>
              )}
            </section>
          )}

          <section className="mt-8 border-t border-(--border) pt-6">
            <h3 className="mb-4 text-base font-bold">Customer reviews</h3>

            <MenuReviewList
              reviews={reviews}
              isLoading={isLoading}
              error={error}
              onRetry={loadReviews}
            />
          </section>
        </div>

        <div className="border-t border-(--border) px-6 py-4">
          <p className="text-center text-[10px] text-(--muted)">
            Reviews are submitted by customers who purchased this dish.
          </p>
        </div>
      </div>
    </div>
  );
}
