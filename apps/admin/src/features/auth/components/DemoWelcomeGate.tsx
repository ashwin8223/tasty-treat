"use client";

import { useState } from "react";

import { ADMIN_APP_ROLES } from "@/lib/auth/roles";
import { useCurrentUserRole } from "@/features/auth/hooks/useCurrentUserRole";

import { DemoWelcomeDialog } from "./DemoWelcomeDialog";

export function DemoWelcomeGate() {
  const { data: role, isSuccess } = useCurrentUserRole();
  const [hasAcknowledged, setHasAcknowledged] = useState(false);

  const shouldShowDialog =
    isSuccess && role === ADMIN_APP_ROLES.DEMO_ADMIN && !hasAcknowledged;

  if (!shouldShowDialog) {
    return null;
  }

  return <DemoWelcomeDialog onContinue={() => setHasAcknowledged(true)} />;
}
