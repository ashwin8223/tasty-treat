"use client";

import { Star } from "lucide-react";

type MenuReviewRatingProps = {
  rating: number;
  interactive?: boolean;
  disabled?: boolean;
  onRatingChange?: (rating: number) => void;
};

export function MenuReviewRating({
  rating,
  interactive = false,
  disabled = false,
  onRatingChange,
}: MenuReviewRatingProps) {
  return (
    <div
      className="flex items-center gap-1"
      role={interactive ? "group" : undefined}
      aria-label={
        interactive ? "Select your rating" : `${rating} out of 5 stars`
      }
    >
      {Array.from({ length: 5 }, (_, index) => {
        const starRating = index + 1;
        const isFilled = starRating <= rating;

        const className = isFilled
          ? "fill-accent text-accent"
          : "fill-transparent text-muted";

        if (interactive) {
          return (
            <button
              key={starRating}
              type="button"
              onClick={() => onRatingChange?.(starRating)}
              disabled={disabled}
              aria-label={`${starRating} out of 5 stars`}
              aria-pressed={rating === starRating}
              className="rounded-md p-1 transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none disabled:opacity-60"
            >
              <Star size={25} aria-hidden="true" className={className} />
            </button>
          );
        }

        return (
          <Star
            key={starRating}
            size={15}
            aria-hidden="true"
            className={className}
          />
        );
      })}
    </div>
  );
}
