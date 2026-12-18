import { Star } from "lucide-react";

import type { CustomerFeedbackData } from "../types";
import { AnalyticsEmptyState } from "./AnalyticsEmptyState";
import { AnalyticsPanel } from "./AnalyticsPanel";

type CustomerFeedbackProps = {
  data: CustomerFeedbackData;
};

export function CustomerFeedback({ data }: CustomerFeedbackProps) {
  const hasReviews = data.totalReviews > 0;
  const hasTopRatedDishes = data.topRatedDishes.length > 0;

  return (
    <section className="space-y-3">
      <div>
        <h2
          className="m-0 text-base font-bold"
          style={{ fontFamily: "Manrope, sans-serif" }}
        >
          Customer Feedback
        </h2>

        <p
          className="mb-0 mt-1 text-[11px]"
          style={{ color: "var(--text-muted)" }}
        >
          Customer satisfaction and menu item ratings
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
        <AnalyticsPanel
          title="Average rating"
          description="Overall customer satisfaction"
        >
          {hasReviews ? (
            <div className="flex min-h-48 flex-col items-center justify-center">
              <div className="flex items-center gap-2">
                <span
                  className="text-5xl font-extrabold tracking-tight"
                  style={{ fontFamily: "Manrope, sans-serif" }}
                >
                  {data.averageRating.toFixed(1)}
                </span>

                <Star
                  size={30}
                  fill="#eab308"
                  stroke="#eab308"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-2 flex items-center gap-1">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    size={17}
                    fill={
                      index < Math.round(data.averageRating)
                        ? "#eab308"
                        : "none"
                    }
                    stroke="#eab308"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p
                className="mb-0 mt-3 text-xs"
                style={{ color: "var(--text-secondary)" }}
              >
                Based on {data.totalReviews.toLocaleString("en-US")} published{" "}
                {data.totalReviews === 1 ? "review" : "reviews"}
              </p>
            </div>
          ) : (
            <div className="flex min-h-48 items-center justify-center">
              <AnalyticsEmptyState message="No customer reviews available for this period." />
            </div>
          )}
        </AnalyticsPanel>

        <AnalyticsPanel
          title="Rating distribution"
          description="Breakdown of published customer ratings"
        >
          {hasReviews ? (
            <div className="flex min-h-48 flex-col justify-center gap-4 py-2">
              {data.ratingDistribution.map((item) => (
                <div
                  key={item.rating}
                  className="grid grid-cols-[36px_minmax(0,1fr)_36px] items-center gap-2"
                >
                  <div className="flex items-center gap-1 text-xs font-semibold">
                    {item.rating}
                    <Star
                      size={12}
                      fill="#eab308"
                      stroke="#eab308"
                      aria-hidden="true"
                    />
                  </div>

                  <div
                    className="h-2 overflow-hidden rounded-full"
                    style={{ background: "var(--border-subtle)" }}
                  >
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${item.percentage}%`,
                        background: "#eab308",
                      }}
                    />
                  </div>

                  <span
                    className="text-right text-[11px] tabular-nums"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-48 items-center justify-center">
              <AnalyticsEmptyState message="No rating distribution available." />
            </div>
          )}
        </AnalyticsPanel>

        <AnalyticsPanel
          title="Top-rated dishes"
          description="Highest-rated dishes with at least 5 reviews"
          action={
            <span
              className="text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              Top 5
            </span>
          }
        >
          {hasTopRatedDishes ? (
            <div className="flex min-h-48 flex-col justify-center divide-y">
              {data.topRatedDishes.map((dish, index) => (
                <div
                  key={`${dish.name}-${index}`}
                  className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <div className="min-w-0">
                    <p
                      className="m-0 truncate text-xs font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {dish.name}
                    </p>

                    <p
                      className="mb-0 mt-1 text-[10px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {dish.reviewCount.toLocaleString("en-US")} reviews
                    </p>
                  </div>

                  <div className="flex flex-none items-center gap-1">
                    <Star
                      size={14}
                      fill="#eab308"
                      stroke="#eab308"
                      aria-hidden="true"
                    />

                    <span className="text-sm font-bold tabular-nums">
                      {dish.averageRating.toFixed(1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-48 items-center justify-center">
              <AnalyticsEmptyState message="No dishes have received at least 5 reviews in this period." />
            </div>
          )}
        </AnalyticsPanel>
      </div>
    </section>
  );
}
