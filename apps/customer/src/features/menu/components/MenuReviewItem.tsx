import { BadgeCheck } from "lucide-react";

import type { MenuReview } from "@/features/menu/actions/menu-review-actions";
import { MenuReviewRating } from "./MenuReviewRating";

type MenuReviewItemProps = {
  review: MenuReview;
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

export function MenuReviewItem({ review }: MenuReviewItemProps) {
  return (
    <article className="py-5 first:pt-0 last:pb-0">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">{review.reviewerName}</h3>

          <div className="mt-1.5 flex items-center gap-2">
            <MenuReviewRating rating={review.rating} />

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
  );
}
