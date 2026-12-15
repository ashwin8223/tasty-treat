"use client";

import { useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  LoaderCircle,
  MessageSquareText,
  Star,
  X,
} from "lucide-react";

import {
  getMenuReviews,
  type MenuReview,
} from "@/data/actions/menu-review-actions";

type MenuReviewsDialogProps = {
  menuItemId: number;
  menuItemName: string;
  averageRating: number;
  reviewCount: number;
  onClose: () => void;
};

function formatReviewDate(date: string): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
}

function RatingStars({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, index) => {
        const isFilled = index < rating;

        return (
          <Star
            key={index}
            size={15}
            aria-hidden="true"
            className={
              isFilled
                ? "fill-accent text-accent"
                : "fill-transparent text-muted"
            }
          />
        );
      })}
    </div>
  );
}

export function MenuReviewsDialog({
  menuItemId,
  menuItemName,
  averageRating,
  reviewCount,
  onClose,
}: MenuReviewsDialogProps) {
  const [reviews, setReviews] = useState<MenuReview[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const requestIdRef = useRef(0);

  // Load reviews when the dialog opens.
  useEffect(() => {
    let isActive = true;
    const requestId = ++requestIdRef.current;

    getMenuReviews(menuItemId)
      .then((result) => {
        if (isActive && requestId === requestIdRef.current) {
          setReviews(result);
        }
      })
      .catch((error: unknown) => {
        console.error("Menu reviews loading failed:", error);

        if (isActive && requestId === requestIdRef.current) {
          setError("Reviews could not be loaded. Please try again.");
        }
      })
      .finally(() => {
        if (isActive && requestId === requestIdRef.current) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
      requestIdRef.current += 1;
    };
  }, [menuItemId]);

  // Retry loading reviews after a failed request.
  async function handleRetry() {
    const requestId = ++requestIdRef.current;

    setIsLoading(true);
    setError(null);

    try {
      const result = await getMenuReviews(menuItemId);

      if (requestId === requestIdRef.current) {
        setReviews(result);
      }
    } catch (error) {
      console.error("Menu reviews loading failed:", error);

      if (requestId === requestIdRef.current) {
        setError("Reviews could not be loaded. Please try again.");
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setIsLoading(false);
      }
    }
  }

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
        {/* Dialog header */}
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
              {reviewCount > 0 ? (
                <>
                  <div className="flex items-center gap-1.5">
                    <Star
                      size={16}
                      className="fill-accent text-accent"
                      aria-hidden="true"
                    />

                    <span className="text-sm font-bold">
                      {averageRating.toFixed(1)}
                    </span>
                  </div>

                  <span className="text-xs text-(--muted)">
                    {reviewCount} {reviewCount === 1 ? "review" : "reviews"}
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

        {/* Reviews content */}
        <div className="scrollbar-tasty overflow-y-auto p-6">
          {isLoading ? (
            <div className="flex min-h-48 flex-col items-center justify-center gap-3">
              <LoaderCircle
                size={27}
                className="animate-spin text-accent motion-reduce:animate-none"
              />

              <p className="text-xs text-(--muted)">
                Loading customer reviews...
              </p>
            </div>
          ) : error ? (
            <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-center">
              <MessageSquareText size={28} className="text-(--muted)" />

              <p className="text-sm text-(--muted)">{error}</p>

              <button
                type="button"
                onClick={handleRetry}
                className="mt-1 rounded-lg border border-accent/40 bg-accent/10 px-4 py-2 text-xs font-semibold text-accent transition-colors hover:bg-accent/20 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
              >
                Try again
              </button>
            </div>
          ) : reviews.length === 0 ? (
            <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-center">
              <MessageSquareText size={30} className="text-(--muted)" />

              <div>
                <h3 className="text-sm font-semibold">No reviews available</h3>

                <p className="mt-1 text-xs text-(--muted)">
                  Customer reviews for this dish will appear here.
                </p>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-(--border)">
              {reviews.map((review) => (
                <article key={review.id} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold">
                        {review.reviewerName}
                      </h3>

                      <div className="mt-1.5 flex items-center gap-2">
                        <RatingStars rating={review.rating} />

                        {review.isVerifiedPurchase && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#83b99a]">
                            <BadgeCheck size={13} />
                            Verified purchase
                          </span>
                        )}
                      </div>
                    </div>

                    <time
                      dateTime={review.createdAt}
                      className="shrink-0 text-[10px] text-(--muted)"
                    >
                      {formatReviewDate(review.createdAt)}
                    </time>
                  </div>

                  {review.comment?.trim() && (
                    <p className="mt-3 text-[13px] leading-relaxed text-(--muted)">
                      {review.comment}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Dialog footer */}
        <div className="border-t border-(--border) px-6 py-4">
          <p className="text-center text-[10px] text-(--muted)">
            Reviews are submitted by customers who purchased this dish.
          </p>
        </div>
      </div>
    </div>
  );
}
