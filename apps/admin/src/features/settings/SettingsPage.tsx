"use client";

import { Lock } from "lucide-react";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { PageHeading } from "@/components/ui/PageHeading";
import { ADMIN_APP_ROLES } from "@/lib/auth/roles";
import { useCurrentUserRole } from "@/features/auth/hooks/useCurrentUserRole";

import { AdminProfileSection } from "./components/AdminProfileSection";
import { RestaurantSettingsSection } from "./components/RestaurantSettingsSection";
import { SecuritySettingsSection } from "./components/SecuritySettingsSection";
import { useSettings } from "./hooks/useSettings";

export function SettingsPage() {
  const {
    data: role,
    isLoading: isRoleLoading,
    isError: isRoleError,
  } = useCurrentUserRole();

  const isAdmin = role === ADMIN_APP_ROLES.ADMIN;

  const { data: settings, isLoading, isError, error, refetch } = useSettings();

  if (isRoleLoading) {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <LoadingSpinner size="lg" label="Checking access..." />
      </div>
    );
  }

  if (isRoleError || !role) {
    return (
      <div role="alert" className="rounded-xl border p-6 text-center">
        <p className="m-0 text-xs">
          Unable to verify your access. Please refresh the page or sign in
          again.
        </p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div>
        <PageHeading
          title="Settings"
          description="Manage your restaurant and administrator preferences."
        />

        <div
          className="rounded-xl border px-5 py-12 text-center"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <Lock
            size={28}
            className="mx-auto mb-3"
            style={{ color: "var(--text-muted)" }}
          />

          <p className="mb-1 text-sm font-bold">Access restricted</p>

          <p className="mb-0 text-xs" style={{ color: "var(--text-muted)" }}>
            Settings are not available in Demo Mode.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeading
        title="Settings"
        description="Manage your administrator profile, restaurant configuration and security."
      />

      <AdminProfileSection />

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
