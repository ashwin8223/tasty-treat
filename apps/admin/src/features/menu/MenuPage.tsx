"use client";

import { Plus } from "lucide-react";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { PageHeading } from "@/components/ui/PageHeading";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

import { MenuContent } from "./components/MenuContent";
import { useMenuPage } from "./hooks/useMenuPage";

export function MenuPage() {
  const menu = useMenuPage();

  return (
    <div>
      <PageHeading
        title="Menu management"
        description="Manage dishes, pricing and availability across your restaurant menu."
        action={
          <PrimaryButton onClick={menu.openCreateDialog}>
            <Plus size={16} /> Add menu item
          </PrimaryButton>
        }
      />

      {menu.isLoading ? (
        <div
          className="flex min-h-80 items-center justify-center rounded-xl border"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <LoadingSpinner size="lg" label="Loading menu items..." />
        </div>
      ) : menu.isError ? (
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
            {menu.error instanceof Error
              ? menu.error.message
              : "Unable to load menu items. Please try again."}
          </p>
        </div>
      ) : (
        <MenuContent {...menu} />
      )}
    </div>
  );
}
