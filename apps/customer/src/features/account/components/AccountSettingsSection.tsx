"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import {
  ChevronRight,
  CircleHelp,
  LogOut,
  Trash2,
  X,
  AlertTriangle,
} from "lucide-react";

import { logout } from "@/features/auth/api/auth";
import { deleteCustomerAccount } from "@/features/customers/actions/customer-account-actions";
import AccountSectionHeading from "./AccountSectionHeading";

export default function AccountSettingsSection() {
  const router = useRouter();

  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState("");
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  async function handleSignOut() {
    if (isSigningOut) return;

    try {
      setIsSigningOut(true);

      await logout();

      toast.success("You have been signed out successfully.");

      router.replace("/login");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to sign out. Please try again.",
      );

      setIsSigningOut(false);
    }
  }

  function closeDeleteDialog() {
    if (isDeletingAccount) return;

    setIsDeleteDialogOpen(false);
    setDeleteConfirmation("");
  }

  async function handleDeleteAccount() {
    if (isDeletingAccount || deleteConfirmation.trim() !== "DELETE") {
      return;
    }

    try {
      setIsDeletingAccount(true);

      await deleteCustomerAccount();

      toast.success("Your Tasty Treat account has been deleted.");

      // Clear the client-side authentication session.
      try {
        await logout();
      } catch {
        // The Auth identity may already have been deleted.
      }

      router.replace("/login");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to delete your account. Please try again.",
      );

      setIsDeletingAccount(false);
    }
  }

  return (
    <div>
      <AccountSectionHeading
        eyebrow="PREFERENCES & ACCOUNT"
        title="Account settings"
        description="Manage your account preferences and account-level actions."
      />

      <div className="space-y-3">
        {/* Help and support */}
        <Link
          href="/contact"
          className="group flex items-center justify-between gap-4 rounded-2xl border border-(--border) bg-(--surface) p-5 transition hover:border-[rgba(232,117,50,0.4)]"
        >
          <span className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-(--surface-2) text-(--accent)">
              <CircleHelp size={18} />
            </span>

            <span>
              <span className="block text-sm font-semibold">
                Help and support
              </span>

              <span className="mt-1 block text-xs text-(--muted)">
                Contact the Tasty Treat team
              </span>
            </span>
          </span>

          <ChevronRight
            size={18}
            className="text-(--muted) transition group-hover:translate-x-0.5 group-hover:text-(--accent)"
          />
        </Link>

        {/* Sign out */}
        <div className="flex flex-col gap-4 rounded-2xl border border-(--border) bg-(--surface) p-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-(--surface-2) text-(--muted)">
              <LogOut size={18} />
            </span>

            <span>
              <span className="block text-sm font-semibold">Sign out</span>

              <span className="mt-1 block text-xs text-(--muted)">
                Sign out of your Tasty Treat account.
              </span>
            </span>
          </span>

          <button
            type="button"
            onClick={handleSignOut}
            disabled={isSigningOut}
            className="w-fit rounded-xl border border-(--border) px-4 py-2 text-xs font-semibold transition hover:border-(--accent) hover:text-(--accent) disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSigningOut ? "Signing out..." : "Sign out"}
          </button>
        </div>

        {/* Delete account */}
        <div className="rounded-2xl border border-red-500/25 bg-red-500/4 p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                <Trash2 size={18} />
              </span>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-red-300">
                  Delete account
                </p>

                <p className="mt-1 text-xs leading-5 text-(--muted)">
                  Permanently delete your Tasty Treat account and anonymize your
                  personal information.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsDeleteDialogOpen(true)}
              className="w-fit shrink-0 rounded-xl border border-red-500/30 px-4 py-2 text-xs font-semibold text-red-300 transition hover:border-red-500 hover:bg-red-500/10"
            >
              Delete account
            </button>
          </div>
        </div>
      </div>

      {/* Delete account confirmation dialog */}
      {isDeleteDialogOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDeleteDialog();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-account-title"
            aria-describedby="delete-account-description"
            className="relative w-full max-w-md rounded-2xl border border-(--border) bg-(--surface) p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={closeDeleteDialog}
              disabled={isDeletingAccount}
              aria-label="Close confirmation dialog"
              className="absolute right-4 top-4 rounded-lg p-2 text-(--muted) transition hover:bg-(--surface-2) hover:text-white disabled:opacity-50"
            >
              <X size={18} />
            </button>

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
              <AlertTriangle size={23} />
            </div>

            <h3 id="delete-account-title" className="text-lg font-bold">
              Delete your account?
            </h3>

            <div
              id="delete-account-description"
              className="mt-3 space-y-3 text-sm leading-6 text-(--muted)"
            >
              <p>
                This action is permanent. Your Tasty Treat authentication
                account and personal profile information will be deleted or
                anonymized.
              </p>

              <p>
                Your historical orders, order items and reservations will be
                retained for restaurant records, but your personal information
                will be removed where applicable.
              </p>

              <p className="font-semibold text-red-300">
                You cannot undo this action.
              </p>
            </div>

            <div className="mt-6">
              <label
                htmlFor="delete-account-confirmation"
                className="mb-2 block text-xs font-semibold text-(--foreground)"
              >
                Type DELETE to confirm
              </label>

              <input
                id="delete-account-confirmation"
                type="text"
                autoComplete="off"
                value={deleteConfirmation}
                onChange={(event) => setDeleteConfirmation(event.target.value)}
                placeholder="Type DELETE"
                disabled={isDeletingAccount}
                className="w-full rounded-xl border border-(--border) bg-(--surface-2) px-4 py-3 text-sm outline-none transition placeholder:text-(--muted) focus:border-red-500 disabled:opacity-50"
              />
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeDeleteDialog}
                disabled={isDeletingAccount}
                className="rounded-xl border border-(--border) px-5 py-3 text-sm font-semibold transition hover:bg-(--surface-2) disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={
                  isDeletingAccount || deleteConfirmation.trim() !== "DELETE"
                }
                className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isDeletingAccount
                  ? "Deleting account..."
                  : "Permanently delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
