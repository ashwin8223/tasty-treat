"use client";

import { RestaurantSettingsSection } from "./components/RestaurantSettingsSection";
import { SecuritySettingsSection } from "./components/SecuritySettingsSection";

export function SettingsPage() {
  return (
    <div>
      <RestaurantSettingsSection />
      <SecuritySettingsSection />
    </div>
  );
}
