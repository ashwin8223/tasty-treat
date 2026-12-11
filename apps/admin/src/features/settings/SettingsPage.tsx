"use client";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { PageHeading } from "@/components/ui/PageHeading";

import { RestaurantSettingsSection } from "./components/RestaurantSettingsSection";
import { SecuritySettingsSection } from "./components/SecuritySettingsSection";
import { useSettings } from "./useSettings";

export function SettingsPage() {
  const { data: settings, isLoading, isError, error, refetch } = useSettings();

  return (
    <div>
      <PageHeading
        title="Restaurant settings"
        description="Configure operating hours, delivery preferences and reservation defaults."
      />

      {isLoading ? (
        <div
          className="flex min-h-80 items-center justify-center rounded-xl border"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <LoadingSpinner size="lg" label="Loading settings..." />
        </div>
      ) : isError ? (
        <div
          role="alert"
          className="rounded-xl border px-5 py-10 text-center"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <p
            className="mb-0 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            {error instanceof Error
              ? error.message
              : "Unable to load settings. Please try again."}
          </p>

          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-4 rounded-lg px-4 py-2 text-xs font-bold text-white"
            style={{ background: "var(--accent)" }}
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <RestaurantSettingsSection settings={settings ?? null} />
          <SecuritySettingsSection />
        </>
      )}
    </div>
  );
}
