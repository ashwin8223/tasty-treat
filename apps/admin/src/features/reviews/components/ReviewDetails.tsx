import {
  ArrowLeft,
  CalendarDays,
  Eye,
  EyeOff,
  Mail,
  MessageSquare,
  ShoppingBag,
  Star,
  User,
} from "lucide-react";

import { SoftBadge } from "@/components/ui/SoftBadge";

import type { AdminReview } from "../types/review";

type ReviewDetailsProps = {
  review: AdminReview | null;
  isReadOnly: boolean;
  isUpdating: boolean;
  onToggleVisibility: (review: AdminReview) => void;
  onBack: () => void;
};

function formatReviewDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleString("en-IN", {
    dateStyle: "long",
    timeStyle: "short",
  });
}

export function ReviewDetails({
  review,
  isReadOnly,
  isUpdating,
  onToggleVisibility,
  onBack,
}: ReviewDetailsProps) {
  if (!review) {
    return (
      <section
        className="flex min-h-80 flex-col items-center justify-center rounded-xl border p-6 text-center"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <span
          className="mb-3 grid h-12 w-12 place-items-center rounded-full"
          style={{
            background: "var(--accent-soft)",
            color: "var(--accent)",
          }}
        >
          <MessageSquare size={21} />
        </span>

        <h3 className="m-0 text-sm font-bold">Select a review</h3>

        <p
          className="mb-0 mt-2 max-w-55 text-xs leading-5"
          style={{ color: "var(--text-muted)" }}
        >
          Choose a customer review to view its full details and moderation
          options.
        </p>
      </section>
    );
  }

  return (
    <section
      aria-label="Selected review details"
      className="overflow-hidden rounded-xl border shadow-(--shadow)"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div
        className="flex items-center justify-between gap-3 border-b p-4"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-2">
          <MessageSquare size={16} style={{ color: "var(--accent)" }} />
          <h3 className="m-0 text-sm font-bold">Review details</h3>
        </div>

        <SoftBadge tone={review.isVisible ? "green" : "orange"}>
          {review.isVisible ? "Published" : "Hidden"}
        </SoftBadge>
      </div>

      <div className="space-y-5 p-4">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-colors xl:hidden"
          style={{
            background: "var(--surface-soft)",
            color: "var(--text-secondary)",
          }}
        >
          <ArrowLeft size={15} />
          Back to Reviews
        </button>

        {/* Menu item and rating */}
        <div>
          <p
            className="mb-1 text-[10px] font-semibold"
            style={{ color: "var(--text-muted)" }}
          >
            MENU ITEM
          </p>

          <h4 className="mb-2 text-sm font-bold">
            {review.menuItemName || "Unknown menu item"}
          </h4>

          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }, (_, index) => (
              <Star
                key={index}
                size={17}
                fill={index < review.rating ? "var(--accent)" : "none"}
                style={{
                  color:
                    index < review.rating ? "var(--accent)" : "var(--border)",
                }}
              />
            ))}

            <span
              className="ml-2 text-xs font-bold"
              style={{ color: "var(--text-secondary)" }}
            >
              {review.rating} / 5
            </span>
          </div>
        </div>

        {/* Review comment */}
        <div>
          <p
            className="mb-2 text-[10px] font-semibold"
            style={{ color: "var(--text-muted)" }}
          >
            CUSTOMER FEEDBACK
          </p>

          <div
            className="rounded-lg p-3 text-xs leading-6"
            style={{
              background: "var(--surface-soft)",
              color: "var(--text-secondary)",
            }}
          >
            {review.comment?.trim() || "No written comment provided."}
          </div>
        </div>

        {/* Customer information */}
        <div className="space-y-3">
          <p
            className="mb-0 text-[10px] font-semibold"
            style={{ color: "var(--text-muted)" }}
          >
            CUSTOMER INFORMATION
          </p>

          <div className="flex items-start gap-3">
            <User size={15} style={{ color: "var(--accent)" }} />

            <div className="min-w-0">
              <p
                className="mb-0 text-[10px]"
                style={{ color: "var(--text-muted)" }}
              >
                Customer
              </p>

              <p className="mb-0 text-xs font-semibold">
                {review.customerName || "Unknown customer"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail size={15} style={{ color: "var(--accent)" }} />

            <div className="min-w-0">
              <p
                className="mb-0 text-[10px]"
                style={{ color: "var(--text-muted)" }}
              >
                Email
              </p>

              <p className="mb-0 break-all text-xs font-semibold">
                {review.customerEmail || "Not available"}
              </p>
            </div>
          </div>
        </div>

        {/* Order and date information */}
        <div className="space-y-3">
          <p
            className="mb-0 text-[10px] font-semibold"
            style={{ color: "var(--text-muted)" }}
          >
            REVIEW INFORMATION
          </p>

          <div className="flex items-start gap-3">
            <ShoppingBag size={15} style={{ color: "var(--accent)" }} />

            <div>
              <p
                className="mb-0 text-[10px]"
                style={{ color: "var(--text-muted)" }}
              >
                Order reference
              </p>

              <p className="mb-0 text-xs font-semibold">
                {review.orderNumber || `Order #${review.orderId}`}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CalendarDays size={15} style={{ color: "var(--accent)" }} />

            <div>
              <p
                className="mb-0 text-[10px]"
                style={{ color: "var(--text-muted)" }}
              >
                Submitted on
              </p>

              <p className="mb-0 text-xs font-semibold">
                {formatReviewDate(review.createdAt)}
              </p>
            </div>
          </div>
        </div>

        {/* Moderation */}
        {!isReadOnly && (
          <div
            className="border-t pt-4"
            style={{ borderColor: "var(--border)" }}
          >
            <button
              type="button"
              onClick={() => onToggleVisibility(review)}
              disabled={isUpdating}
              className="flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
              style={{
                background: review.isVisible
                  ? "var(--accent-soft)"
                  : "var(--green-soft)",
                color: review.isVisible ? "var(--accent)" : "var(--green)",
              }}
            >
              {review.isVisible ? <EyeOff size={15} /> : <Eye size={15} />}

              {isUpdating
                ? "Updating..."
                : review.isVisible
                  ? "Hide review"
                  : "Restore review"}
            </button>

            <p
              className="mb-0 mt-2 text-center text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              {review.isVisible
                ? "This review will no longer appear publicly."
                : "This review will become visible to customers again."}
            </p>
          </div>
        )}

        {isReadOnly && (
          <div
            className="rounded-lg border p-3 text-center text-[10px]"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-muted)",
            }}
          >
            Review moderation is disabled in Demo Mode.
          </div>
        )}
      </div>
    </section>
  );
}
