"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

import { ReservationDetails } from "./ReservationDetails";
import { ReservationStatusSection } from "./ReservationStatusSection";
import { ReservationTableAssignment } from "./ReservationTableAssignment";

import { useReservationRole } from "../hooks/useReservationRole";

import type { Reservation } from "../types";

type ReservationManagementPanelProps = {
  reservation: Reservation;
  onClose: () => void;
};

export function ReservationManagementPanel({
  reservation,
  onClose,
}: ReservationManagementPanelProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useLockBodyScroll();
  useEscapeKey(onClose);

  const {
    data: role,
    isLoading: isRoleLoading,
    isError: isRoleError,
  } = useReservationRole();

  const isReadOnly =
    role !== "admin" ||
    isRoleLoading ||
    isRoleError ||
    reservation.status === "Cancelled" ||
    reservation.status === "Rejected" ||
    reservation.status === "Completed";

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  return (
    <div className="fixed inset-0 z-100">
      <button
        type="button"
        aria-label="Close reservation management"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-black/50 backdrop-blur-[2px]"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-drawer-title"
        className="absolute right-0 top-0 flex h-full w-full max-w-2xl flex-col shadow-2xl"
        style={{
          background: "var(--surface)",
          borderLeft: "1px solid var(--border)",
        }}
      >
        <div
          className="flex shrink-0 items-center justify-between gap-3 border-b p-5"
          style={{ borderColor: "var(--border)" }}
        >
          <div>
            <h2 id="reservation-drawer-title" className="text-base font-bold">
              Manage reservation
            </h2>

            <p
              className="mt-1 text-xs"
              style={{ color: "var(--text-secondary)" }}
            >
              Booking {reservation.id} · {reservation.guest}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-2 transition hover:bg-black/5"
          >
            <X size={19} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <ReservationDetails reservation={reservation} />

          <ReservationStatusSection
            reservation={reservation}
            role={role ?? null}
            isRoleLoading={isRoleLoading}
            isRoleError={isRoleError}
          />

          <ReservationTableAssignment
            reservation={reservation}
            isReadOnly={isReadOnly}
            role={role ?? null}
          />
        </div>
      </aside>
    </div>
  );
}
