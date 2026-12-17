import { LoaderCircle, MessageSquareText } from "lucide-react";

import type { MenuReview } from "@/features/menu/actions/menu-review-actions";
import { MenuReviewItem } from "./MenuReviewItem";

type MenuReviewListProps = {
  reviews: MenuReview[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
};

export function MenuReviewList({
  reviews,
  isLoading,
  error,
  onRetry,
}: MenuReviewListProps) {
  if (isLoading) {
    return (
      <div className="flex min-h-48 flex-col items-center justify-center gap-3">
        <LoaderCircle
          size={27}
          className="animate-spin text-accent motion-reduce:animate-none"
        />

        <p className="text-xs text-(--muted)">Loading customer reviews...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-center">
        <MessageSquareText size={28} className="text-(--muted)" />

        <p className="text-sm text-(--muted)">{error}</p>

        <button
          type="button"
          onClick={onRetry}
          className="mt-1 rounded-lg border border-accent/40 bg-accent/10 px-4 py-2 text-xs font-semibold text-accent transition-colors hover:bg-accent/20 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
        >
          Try again
        </button>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-center">
        <MessageSquareText size={30} className="text-(--muted)" />

        <div>
          <h3 className="text-sm font-semibold">No reviews available</h3>

          <p className="mt-1 text-xs text-(--muted)">
            Customer reviews for this dish will appear here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="divide-y divide-(--border)">
      {reviews.map((review) => (
        <MenuReviewItem key={review.id} review={review} />
      ))}
    </div>
  );
}
