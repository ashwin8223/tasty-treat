import { Clock3 } from "lucide-react";
import { AnalyticsEmptyState } from "./AnalyticsEmptyState";
import { AnalyticsPanel } from "./AnalyticsPanel";

export interface HourlyOrderData {
  hour: string;
  orders: number;
}

interface PeakOrderingHoursProps {
  data: HourlyOrderData[];
}

export function PeakOrderingHours({ data }: PeakOrderingHoursProps) {
  const peakOrders = Math.max(0, ...data.map((item) => item.orders));

  const peakHour = data.find((item) => item.orders === peakOrders);

  return (
    <AnalyticsPanel
      title="Peak ordering hours"
      description="Order volume by hour of day · Identify your busiest service windows"
    >
      {peakOrders > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
            {data.map((item) => {
              const intensity = item.orders / peakOrders;

              return (
                <div
                  key={item.hour}
                  className="rounded-lg border px-2 py-3 text-center"
                  style={{
                    background: `color-mix(in srgb, var(--accent) ${Math.round(intensity * 24)}%, var(--surface))`,
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <strong className="block text-sm">{item.orders}</strong>

                  <span
                    className="mt-1 block text-[10px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.hour}
                  </span>
                </div>
              );
            })}
          </div>

          <div
            className="mt-3 flex items-center justify-between text-[10px]"
            style={{ color: "var(--text-muted)" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <Clock3 size={12} />
              Orders per hour
            </span>

            <span>Peak: {peakHour?.hour ?? "—"}</span>
          </div>
        </>
      ) : (
        <AnalyticsEmptyState message="No ordering activity available." />
      )}
    </AnalyticsPanel>
  );
}
