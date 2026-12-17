"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import type { AccountSection } from "./types/account";
import type {
  Customer,
  CustomerAddress,
} from "@/features/customers/api/apiCustomers";
import type { CustomerReservation } from "@/features/reservations/api/apiReservations";

import AccountPageHeader from "./components/AccountPageHeader";
import AccountSidebar from "./components/AccountSidebar";

import AccountOverviewSection from "./components/AccountOverviewSection";
import AccountAddressesSection from "./components/AccountAddressesSection";
import AccountProfileSection from "./components/AccountProfileSection";
import AccountSecuritySection from "./components/AccountSecuritySection";
import AccountSettingsSection from "./components/AccountSettingsSection";
import AccountReservationsSection from "./components/AccountReservationSection";

type AccountDashboardProps = {
  customer: Customer | null;
  authEmail: string | null;
  reservations: CustomerReservation[];
  addresses: CustomerAddress[];
  hasEmailPassword: boolean;
};

export default function AccountDashboard({
  customer,
  authEmail,
  reservations,
  addresses,
  hasEmailPassword,
}: AccountDashboardProps) {
  const router = useRouter();

  const [activeSection, setActiveSection] =
    useState<AccountSection>("overview");

  function selectSection(section: AccountSection) {
    if (section === "orders") {
      router.push("/orders");
      return;
    }

    setActiveSection(section);
  }

  return (
    <section className="mx-auto min-h-[65vh] w-[min(1160px,calc(100%-48px))] pt-18.75 pb-25 max-[700px]:w-[min(calc(100%-32px),560px)] max-[700px]:pt-13.75 max-[700px]:pb-17.5">
      <AccountPageHeader />

      <div className="grid items-start gap-7 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-9">
        <AccountSidebar
          activeSection={activeSection}
          onSectionChange={selectSection}
        />

        <div className="min-w-0">
          {activeSection === "overview" && (
            <AccountOverviewSection onSectionChange={selectSection} />
          )}

          {activeSection === "reservations" && (
            <AccountReservationsSection reservations={reservations} />
          )}

          {activeSection === "addresses" && (
            <AccountAddressesSection addresses={addresses} />
          )}

          {activeSection === "profile" && (
            <AccountProfileSection customer={customer} authEmail={authEmail} />
          )}

          {activeSection === "security" && (
            <AccountSecuritySection hasEmailPassword={hasEmailPassword} />
          )}

          {activeSection === "settings" && <AccountSettingsSection />}
        </div>
      </div>
    </section>
  );
}
