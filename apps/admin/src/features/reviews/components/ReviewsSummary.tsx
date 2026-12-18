import {
  Eye,
  EyeOff,
  MessageSquare,
  Star,
  TrendingDown,
  type LucideIcon,
} from "lucide-react";

import { Panel } from "@/components/ui/Panel";

import type { ReviewsOverview } from "../types/review";

type ReviewsSummaryProps = {
  overview: ReviewsOverview;
};

type SummaryCardProps = {
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
};

function SummaryCard({
  label,
  value,
  description,
  icon: Icon,
}: SummaryCardProps) {
  return (
    <div
      className="rounded-xl border p-4 shadow-(--shadow)"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className="text-[10px] font-semibold sm:text-[11px]"
          style={{ color: "var(--text-secondary)" }}
        >
          {label}
        </span>

        <Icon size={17} style={{ color: "var(--accent)" }} />
      </div>

      <div className="mt-3 text-xl font-extrabold sm:text-2xl">{value}</div>

      <p
        className="mb-0 mt-1 text-[9px] sm:text-[10px]"
        style={{ color: "var(--text-muted)" }}
      >
        {description}
      </p>
    </div>
  );
}

export function ReviewsSummary({ overview }: ReviewsSummaryProps) {
  const summaryCards: SummaryCardProps[] = [
    {
      label: "Total reviews",
      value: overview.totalReviews.toLocaleString(),
      description: "Published and hidden reviews",
      icon: MessageSquare,
    },
    {
      label: "Average rating",
      value: `${overview.averageRating.toFixed(1)} / 5`,
      description: "Based on published reviews",
      icon: Star,
    },
    {
      label: "Published reviews",
      value: overview.publishedReviews.toLocaleString(),
      description: "Currently visible to customers",
      icon: Eye,
    },
    {
      label: "Low-rated reviews",
      value: overview.lowRatedReviews.toLocaleString(),
      description: "Published reviews rated 1–2 stars",
      icon: TrendingDown,
    },
  ];

  return (
    <div className="mb-5 space-y-5">
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <SummaryCard key={card.label} {...card} />
        ))}
      </div>

      <Panel
        title="Rating distribution"
        description="Distribution of published customer reviews across all five rating levels."
      >
        <div className="space-y-4 p-4 sm:p-5">
          {[...overview.ratingDistribution]
            .sort((a, b) => b.rating - a.rating)
            .map((item) => (
              <div
                key={item.rating}
                className="grid grid-cols-[65px_minmax(0,1fr)_55px] items-center gap-3"
              >
                <div className="flex items-center gap-1.5 text-xs font-semibold">
                  <Star
                    size={13}
                    fill="var(--accent)"
                    style={{ color: "var(--accent)" }}
                  />
                  {item.rating} star
                </div>

                <div
                  className="h-2 overflow-hidden rounded-full"
                  style={{ background: "var(--surface-soft)" }}
                  role="progressbar"
                  aria-label={`${item.rating}-star reviews`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={item.percentage}
                >
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.min(100, Math.max(0, item.percentage))}%`,
                      background: "var(--accent)",
                    }}
                  />
                </div>

                <div
                  className="text-right text-[10px] font-semibold"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.count.toLocaleString()} ({item.percentage.toFixed(1)}%)
                </div>
              </div>
            ))}
        </div>
      </Panel>

      <div
        className="flex items-center gap-2 rounded-lg border px-4 py-3 text-xs"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
          color: "var(--text-secondary)",
        }}
      >
        <EyeOff size={15} />
        <span>
          {overview.hiddenReviews.toLocaleString()} hidden reviews are excluded
          from the average rating and distribution.
        </span>
      </div>
    </div>
  );
}
