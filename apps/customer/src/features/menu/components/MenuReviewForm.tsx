"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Controller, useForm, useWatch } from "react-hook-form";

import {
  type ReviewableOrder,
  type ReviewSubmissionInput,
} from "@/features/menu/actions/menu-review-actions";
import { MenuReviewRating } from "./MenuReviewRating";

type MenuReviewFormProps = {
  menuItemId: number;
  orders: ReviewableOrder[];
  isAuthenticated: boolean;
  isLoadingOrders: boolean;
  isSubmitting: boolean;
  error: string | null;
  onLoadOrders: () => Promise<void>;
  onSubmit: (input: ReviewSubmissionInput) => Promise<boolean>;
};

type ReviewFormValues = {
  orderId: string;
  rating: number;
  comment: string;
};

export function MenuReviewForm({
  menuItemId,
  orders,
  isAuthenticated,
  isLoadingOrders,
  isSubmitting,
  error,
  onLoadOrders,
  onSubmit,
}: MenuReviewFormProps) {
  const [success, setSuccess] = useState(false);
  const [orderDropdownOpen, setOrderDropdownOpen] = useState(false);

  const orderDropdownRef = useRef<HTMLDivElement>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReviewFormValues>({
    defaultValues: {
      orderId: "",
      rating: 0,
      comment: "",
    },
  });

  const comment = useWatch({
    control,
    name: "comment",
  });

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        orderDropdownRef.current &&
        !orderDropdownRef.current.contains(event.target as Node)
      ) {
        setOrderDropdownOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOrderDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleReviewSubmit = async (values: ReviewFormValues) => {
    setSuccess(false);

    const submitted = await onSubmit({
      orderId: Number(values.orderId),
      menuItemId,
      rating: values.rating,
      comment: values.comment,
    });

    if (submitted) {
      reset();
      setSuccess(true);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="border-t border-(--border) pt-5">
        <p className="text-sm text-(--muted)">Sign in to review this dish.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(handleReviewSubmit)}
      className="space-y-4 border-t border-(--border) pt-5"
    >
      {isLoadingOrders && orders.length === 0 ? (
        <p className="text-xs text-(--muted)">Loading eligible orders...</p>
      ) : orders.length === 0 ? (
        <div>
          <p className="text-xs text-(--muted)">
            No eligible orders found for this dish.
          </p>

          <button
            type="button"
            onClick={() => void onLoadOrders()}
            className="mt-2 text-xs font-semibold text-accent"
          >
            Check again
          </button>
        </div>
      ) : (
        <>
          <div>
            <label className="mb-2 block text-xs font-medium">
              Select your delivered order
            </label>

            <Controller
              name="orderId"
              control={control}
              rules={{
                required: "Please select an order.",
              }}
              render={({ field }) => {
                const selectedOrder = orders.find(
                  (order) => String(order.id) === field.value,
                );

                return (
                  <div ref={orderDropdownRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setOrderDropdownOpen((open) => !open)}
                      disabled={isLoadingOrders || isSubmitting}
                      aria-expanded={orderDropdownOpen}
                      aria-haspopup="listbox"
                      className={`flex min-h-10.5 w-full cursor-pointer items-center justify-between gap-2.5 rounded-[7px] border bg-surface px-3.25 text-left text-[11px] text-foreground transition-colors duration-200 hover:border-accent/60 disabled:cursor-not-allowed disabled:opacity-50 ${
                        orderDropdownOpen ? "border-accent/60" : "border-line"
                      }`}
                    >
                      <span className="truncate">
                        {selectedOrder
                          ? `${selectedOrder.orderNumber} · ${new Date(selectedOrder.createdAt).toLocaleDateString()}`
                          : "Choose an order"}
                      </span>

                      <ChevronDown
                        size={14}
                        className={`shrink-0 text-accent transition-transform duration-200 ${
                          orderDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {orderDropdownOpen && (
                      <div
                        className="scrollbar-tasty animate-dropdown-appear absolute top-[calc(100%+7px)] left-0 z-20 max-h-55 w-full overflow-x-hidden overflow-y-auto rounded-lg border border-accent/20 bg-surface p-1.25 shadow-[0_12px_30px_rgba(0,0,0,0.4)]"
                        role="listbox"
                        aria-label="Select delivered order"
                      >
                        {orders.map((order) => {
                          const isSelected = field.value === String(order.id);

                          return (
                            <button
                              key={order.id}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              className={`flex min-h-8.5 w-full cursor-pointer items-center justify-between gap-2 rounded-[5px] border-0 px-2.5 py-1.75 text-left text-[11px] transition-colors duration-150 ${
                                isSelected
                                  ? "bg-accent/13 font-bold text-accent"
                                  : "bg-transparent text-[#b8bbb5] hover:bg-accent/10 hover:text-foreground"
                              }`}
                              onClick={() => {
                                field.onChange(String(order.id));
                                setOrderDropdownOpen(false);
                              }}
                            >
                              <span>
                                {order.orderNumber} ·{" "}
                                {new Date(order.createdAt).toLocaleDateString()}
                              </span>

                              {isSelected && (
                                <span className="text-[12px] font-bold text-accent">
                                  ✓
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }}
            />

            {errors.orderId && (
              <p className="mt-1 text-xs text-red-500">
                {errors.orderId.message}
              </p>
            )}
          </div>

          <div>
            <p className="mb-2 text-xs font-medium">Your rating</p>

            <Controller
              name="rating"
              control={control}
              rules={{
                required: "Please select a rating.",
                min: {
                  value: 1,
                  message: "Please select a rating.",
                },
              }}
              render={({ field }) => (
                <MenuReviewRating
                  rating={field.value}
                  interactive
                  disabled={isSubmitting}
                  onRatingChange={field.onChange}
                />
              )}
            />

            {errors.rating && (
              <p className="mt-1 text-xs text-red-500">
                {errors.rating.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="review-comment"
              className="mb-2 block text-xs font-medium"
            >
              Your comments (optional)
            </label>

            <textarea
              id="review-comment"
              {...register("comment", {
                maxLength: {
                  value: 500,
                  message: "Comments cannot exceed 500 characters.",
                },
              })}
              rows={3}
              disabled={isSubmitting}
              placeholder="Tell us what you thought..."
              className="w-full resize-none rounded-lg border border-(--border) bg-transparent px-3 py-2.5 text-sm focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            />

            <p className="mt-1 text-right text-[10px] text-(--muted)">
              {(comment ?? "").length}/500
            </p>

            {errors.comment && (
              <p className="mt-1 text-xs text-red-500">
                {errors.comment.message}
              </p>
            )}
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}

          {success && (
            <p className="text-xs text-green-600">
              Your review was submitted successfully.
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-accent px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Submitting..." : "Submit review"}
          </button>
        </>
      )}
    </form>
  );
}
