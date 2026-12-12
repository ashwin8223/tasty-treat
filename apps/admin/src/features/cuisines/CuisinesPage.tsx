"use client";

import { Plus } from "lucide-react";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { PageHeading } from "@/components/ui/PageHeading";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

import { CuisinesContent } from "./components/CuisinesContent";
import { useCuisinesPage } from "./hooks/useCuisinesPage";

export function CuisinesPage() {
  const cuisines = useCuisinesPage();

  return (
    <div>
      <PageHeading
        title="Cuisine management"
        description="Maintain cuisine labels used to organize and describe your menu."
        action={
          cuisines.canManage ? (
            <PrimaryButton onClick={cuisines.openCreateDialog}>
              <Plus size={16} /> Add cuisine
            </PrimaryButton>
          ) : undefined
        }
      />

      {cuisines.isLoading ? (
        <div
          className="flex min-h-80 items-center justify-center rounded-xl border"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <LoadingSpinner size="lg" label="Loading cuisines..." />
        </div>
      ) : cuisines.isError ? (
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
            {cuisines.error instanceof Error
              ? cuisines.error.message
              : "Unable to load cuisines. Please try again."}
          </p>
        </div>
      ) : (
        <CuisinesContent {...cuisines} />
      )}
    </div>
  );
}
