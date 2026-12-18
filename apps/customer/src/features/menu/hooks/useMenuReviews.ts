"use client";

import { useCallback, useEffect, useState } from "react";

import {
  getMenuReviews,
  getReviewableOrders,
  submitMenuReview,
  type MenuReview,
  type ReviewableOrder,
  type ReviewSubmissionInput,
} from "@/features/menu/actions/menu-review-actions";

export function useMenuReviews(menuItemId: number) {
  const [reviews, setReviews] = useState<MenuReview[]>([]);
  const [reviewableOrders, setReviewableOrders] = useState<ReviewableOrder[]>(
    [],
  );
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const loadReviews = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      setReviews(await getMenuReviews(menuItemId));
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Reviews could not be loaded",
      );
    } finally {
      setIsLoading(false);
    }
  }, [menuItemId]);

  const loadReviewableOrders = useCallback(async () => {
    try {
      setIsLoadingOrders(true);
      setSubmissionError(null);

      const result = await getReviewableOrders(menuItemId);

      setIsAuthenticated(result.isAuthenticated);
      setReviewableOrders(result.orders);
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : "Eligible orders could not be loaded",
      );
    } finally {
      setIsLoadingOrders(false);
    }
  }, [menuItemId]);

  const submitReview = async (
    input: ReviewSubmissionInput,
  ): Promise<boolean> => {
    try {
      setIsSubmitting(true);
      setSubmissionError(null);

      await submitMenuReview(input);

      await Promise.all([loadReviews(), loadReviewableOrders()]);

      return true;
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : "Your review could not be submitted",
      );

      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadReviews();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [loadReviews]);

  return {
    reviews,
    reviewableOrders,
    isAuthenticated,
    isLoading,
    isLoadingOrders,
    isSubmitting,
    error,
    submissionError,
    loadReviews,
    loadReviewableOrders,
    submitReview,
  };
}
