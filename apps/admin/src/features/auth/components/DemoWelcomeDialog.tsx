"use client";

import { useEffect, useRef } from "react";
import type { KeyboardEvent } from "react";
import {
  CheckCircle2,
  Eye,
  Info,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";

import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

type DemoWelcomeDialogProps = {
  onContinue: () => void;
};

const availableFeatures = [
  {
    title: "Dashboard & Analytics",
    description: "View performance summaries, metrics and reports.",
  },
  {
    title: "Orders & Reservations",
    description: "Explore order records, booking details and statuses.",
  },
  {
    title: "Menu & Catalog",
    description: "Browse menu items, categories and cuisines.",
  },
  {
    title: "Tables",
    description: "View dining areas, table configurations and capacity.",
  },
  {
    title: "Customers & Messages",
    description: "Explore customer profiles and contact enquiries.",
  },
  {
    title: "Reviews & Feedback",
    description: "Review customer ratings, feedback and review analytics.",
  },
];

const restrictedFeatures = [
  "Create, edit or delete restaurant records.",
  "Change order, reservation or message statuses.",
  "Modify menu items, pricing, availability or images.",
  "Add, edit or remove categories, cuisines and tables.",
  "Access Settings, profile management or security controls.",
];

export function DemoWelcomeDialog({ onContinue }: DemoWelcomeDialogProps) {
  const dialogRef = useRef<HTMLElement>(null);
  const continueButtonRef = useRef<HTMLButtonElement>(null);

  useLockBodyScroll();

  useEffect(() => {
    const previouslyFocusedElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    dialogRef.current?.focus({ preventScroll: true });

    return () => {
      previouslyFocusedElement?.focus();
    };
  }, []);

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();
      continueButtonRef.current?.focus();
    }
  }

  return (
    <div className="fixed inset-0 z-60 flex items-start justify-center overflow-y-auto bg-black/45 p-4 backdrop-blur-sm sm:items-center">
      <section
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-welcome-title"
        aria-describedby="demo-welcome-description"
        onKeyDown={handleKeyDown}
        className="max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-2xl border shadow-(--shadow)"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <header
          className="border-b p-5 sm:p-6"
          style={{ borderColor: "var(--border)" }}
        >
          <div
            className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
            style={{
              background: "var(--accent-soft)",
              color: "var(--accent)",
            }}
          >
            <ShieldCheck size={23} aria-hidden="true" />
          </div>

          <div className="mb-2 flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-bold tracking-wider"
              style={{
                background: "var(--accent-soft)",
                color: "var(--accent)",
              }}
            >
              <Eye size={11} aria-hidden="true" />
              DEMO ACCESS
            </span>
          </div>

          <h2
            id="demo-welcome-title"
            className="mb-2 text-lg font-bold sm:text-xl"
          >
            Welcome to Tasty Treat Admin
          </h2>

          <p
            id="demo-welcome-description"
            className="mb-0 max-w-xl text-xs leading-6"
            style={{ color: "var(--text-secondary)" }}
          >
            You are accessing the demonstration environment with read-only
            permissions. You can explore the administration workspace and review
            its features without making changes.
          </p>
        </header>

        <div className="space-y-5 p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <section
              className="rounded-xl border p-4"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <div className="mb-3 flex items-center gap-2">
                <CheckCircle2
                  size={16}
                  style={{ color: "var(--green)" }}
                  aria-hidden="true"
                />

                <h3 className="mb-0 text-xs font-bold">Available to explore</h3>
              </div>

              <ul className="m-0 space-y-3 p-0">
                {availableFeatures.map((feature) => (
                  <li key={feature.title} className="list-none">
                    <p className="mb-1 text-[11px] font-semibold">
                      {feature.title}
                    </p>

                    <p
                      className="mb-0 text-[10px] leading-5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {feature.description}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section
              className="rounded-xl border p-4"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <div className="mb-3 flex items-center gap-2">
                <LockKeyhole
                  size={16}
                  style={{ color: "var(--text-muted)" }}
                  aria-hidden="true"
                />

                <h3 className="mb-0 text-xs font-bold">
                  Restricted operations
                </h3>
              </div>

              <ul className="m-0 space-y-3 p-0">
                {restrictedFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex list-none items-start gap-2"
                  >
                    <span
                      className="mt-0.5 text-[11px]"
                      style={{ color: "var(--text-muted)" }}
                      aria-hidden="true"
                    >
                      •
                    </span>

                    <span
                      className="text-[10px] leading-5"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div
            className="flex items-start gap-3 rounded-xl border p-3.5"
            style={{
              background: "var(--surface-soft)",
              borderColor: "var(--border)",
            }}
          >
            <Info
              size={16}
              className="mt-0.5 shrink-0"
              style={{ color: "var(--accent)" }}
              aria-hidden="true"
            />

            <p
              className="mb-0 text-[10px] leading-5"
              style={{ color: "var(--text-secondary)" }}
            >
              Demo access is provided for evaluation purposes only. Please do
              not enter personal, confidential or sensitive information.
              Administrative changes and operational actions are not available
              in this environment.
            </p>
          </div>
        </div>

        <footer
          className="flex justify-center border-t p-5 sm:px-6"
          style={{ borderColor: "var(--border)" }}
        >
          <button
            ref={continueButtonRef}
            type="button"
            onClick={onContinue}
            className="inline-flex h-10 items-center justify-center rounded-lg px-5 text-xs font-bold text-white transition-opacity hover:opacity-90"
            style={{ background: "var(--accent)" }}
          >
            Acknowledge & Continue
          </button>
        </footer>
      </section>
    </div>
  );
}
