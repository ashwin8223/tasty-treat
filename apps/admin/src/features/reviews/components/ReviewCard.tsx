import { CalendarDays, ShoppingBag, User } from "lucide-react";

import { SoftBadge } from "@/components/ui/SoftBadge";

import type { AdminReview } from "../types/review";

type ReviewCardProps = {
  review: AdminReview;
  onSelect: (review: AdminReview) => void;
  isSelected: boolean;
};

function formatReviewDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return date.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function ReviewCard({ review, onSelect, isSelected }: ReviewCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(review)}
      aria-pressed={isSelected}
      className="block w-full rounded-xl border p-4 text-left transition-colors"
      style={{
        background: isSelected ? "var(--surface-soft)" : "var(--surface)",
        borderColor: isSelected ? "var(--accent)" : "var(--border)",
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="mb-1 truncate text-xs font-bold">
            {review.menuItemName || "Unknown menu item"}
          </p>

          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }, (_, index) => (
              <span
                key={index}
                aria-hidden="true"
                className="text-sm"
                style={{
                  color:
                    index < review.rating ? "var(--accent)" : "var(--border)",
                }}
              >
                ★
              </span>
            ))}

            <span
              className="ml-1 text-[10px] font-semibold"
              style={{ color: "var(--text-secondary)" }}
            >
              {review.rating}/5
            </span>
          </div>
        </div>

        <SoftBadge tone={review.isVisible ? "green" : "orange"}>
          {review.isVisible ? "Published" : "Hidden"}
        </SoftBadge>
      </div>

      <p
        className="mb-3 mt-3 line-clamp-2 text-[11px] leading-5"
        style={{ color: "var(--text-secondary)" }}
      >
        {review.comment?.trim() || "No written comment provided."}
      </p>

      <div
        className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-3"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <span
          className="inline-flex min-w-0 items-center gap-1.5 text-[10px]"
          style={{ color: "var(--text-muted)" }}
        >
          <User size={12} className="shrink-0" />
          <span className="truncate">
            {review.customerName || "Unknown customer"}
          </span>
        </span>

        <span
          className="inline-flex items-center gap-1.5 text-[10px]"
          style={{ color: "var(--text-muted)" }}
        >
          <ShoppingBag size={12} />
          {review.orderNumber || `Order #${review.orderId}`}
        </span>

        <span
          className="inline-flex items-center gap-1.5 text-[10px]"
          style={{ color: "var(--text-muted)" }}
        >
          <CalendarDays size={12} />
          {formatReviewDate(review.createdAt)}
        </span>
      </div>
    </button>
  );
}
