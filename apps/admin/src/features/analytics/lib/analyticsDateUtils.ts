import type { AnalyticsPeriod } from "../types";

export type DateRange = {
  start: Date;
  end: Date;
};

export type TimeBucket = {
  key: string;
  label: string;
};

const DAY_IN_MS = 24 * 60 * 60 * 1000;

function getCalendarDayNumber(date: Date): number {
  return (
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_IN_MS
  );
}

export function getPeriodRange(period: AnalyticsPeriod): DateRange {
  const end = new Date();
  const start = new Date(end);

  if (period === "12m") {
    start.setDate(1);
    start.setHours(0, 0, 0, 0);
    start.setMonth(start.getMonth() - 11);
  } else {
    const days = Number.parseInt(period, 10);

    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - (days - 1));
  }

  return { start, end };
}

export function getPreviousRange(
  range: DateRange,
  period: AnalyticsPeriod,
): DateRange {
  const start = new Date(range.start);

  if (period === "12m") {
    start.setMonth(start.getMonth() - 12);
  } else {
    const days = Number.parseInt(period, 10);
    start.setDate(start.getDate() - days);
  }

  return {
    start,
    end: new Date(range.start),
  };
}

export function getDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function formatDateLabel(date: Date, period: AnalyticsPeriod): string {
  if (period === "7d") {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
    });
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: period === "12m" ? undefined : "numeric",
  });
}

export function getTimeBuckets(
  range: DateRange,
  period: AnalyticsPeriod,
): TimeBucket[] {
  if (period === "12m") {
    return Array.from({ length: 12 }, (_, index) => {
      const date = new Date(range.start);
      date.setMonth(date.getMonth() + index);

      return {
        key: `${date.getFullYear()}-${date.getMonth()}`,
        label: date.toLocaleDateString("en-US", {
          month: "short",
        }),
      };
    });
  }

  if (period === "90d") {
    return Array.from({ length: 13 }, (_, index) => {
      const date = new Date(range.start);
      date.setDate(date.getDate() + index * 7);

      return {
        key: String(index),
        label: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
      };
    });
  }

  const days = period === "7d" ? 7 : 30;

  return Array.from({ length: days }, (_, index) => {
    const date = new Date(range.start);
    date.setDate(date.getDate() + index);

    return {
      key: getDateKey(date),
      label: formatDateLabel(date, period),
    };
  });
}

export function getBucketKey(
  date: Date,
  range: DateRange,
  period: AnalyticsPeriod,
): string {
  if (period === "12m") {
    return `${date.getFullYear()}-${date.getMonth()}`;
  }

  if (period === "90d") {
    const index = Math.floor(
      (getCalendarDayNumber(date) - getCalendarDayNumber(range.start)) / 7,
    );

    return String(index);
  }

  return getDateKey(date);
}
