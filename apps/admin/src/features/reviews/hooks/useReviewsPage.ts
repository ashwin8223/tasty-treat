import { useMemo, useState } from "react";

import { useReviews } from "./useReviews";

import type {
  AdminReview,
  ReviewRatingFilter,
  ReviewSortOption,
  ReviewVisibilityFilter,
} from "../types/review";

const EMPTY_REVIEWS: AdminReview[] = [];
const DEFAULT_PAGE_SIZE = 10;

export function useReviewsPage() {
  const [search, setSearch] = useState("");
  const [visibilityFilter, setVisibilityFilter] =
    useState<ReviewVisibilityFilter>("all");
  const [ratingFilter, setRatingFilter] = useState<ReviewRatingFilter>("all");
  const [sortOption, setSortOption] = useState<ReviewSortOption>("newest");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [selectedReviewId, setSelectedReviewId] = useState<number | null>(null);

  const reviewsQuery = useReviews();

  const reviews = reviewsQuery.data?.reviews ?? EMPTY_REVIEWS;
  const overview = reviewsQuery.data?.overview;
  const isReadOnly = reviewsQuery.data?.access === "read_only";

  const filteredReviews = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return reviews.filter((review) => {
      const matchesSearch =
        !searchValue ||
        [
          review.customerName,
          review.customerEmail,
          review.menuItemName,
          review.comment,
          review.orderNumber,
        ].some((value) => value?.toLowerCase().includes(searchValue));

      const matchesVisibility =
        visibilityFilter === "all" ||
        (visibilityFilter === "published" && review.isVisible) ||
        (visibilityFilter === "hidden" && !review.isVisible);

      const matchesRating =
        ratingFilter === "all" || review.rating === ratingFilter;

      return matchesSearch && matchesVisibility && matchesRating;
    });
  }, [reviews, search, visibilityFilter, ratingFilter]);

  const sortedReviews = useMemo(() => {
    return [...filteredReviews].sort((a, b) => {
      switch (sortOption) {
        case "newest":
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );

        case "oldest":
          return (
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          );

        case "highest":
          return b.rating - a.rating;

        case "lowest":
          return a.rating - b.rating;
      }
    });
  }, [filteredReviews, sortOption]);

  const totalPages = Math.max(1, Math.ceil(sortedReviews.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginatedReviews = useMemo(
    () =>
      sortedReviews.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [sortedReviews, currentPage, pageSize],
  );

  const selectedReview =
    reviews.find((review) => review.id === selectedReviewId) ?? null;

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleVisibilityFilterChange(value: ReviewVisibilityFilter) {
    setVisibilityFilter(value);
    setPage(1);
  }

  function handleRatingFilterChange(value: ReviewRatingFilter) {
    setRatingFilter(value);
    setPage(1);
  }

  function handleSortChange(value: ReviewSortOption) {
    setSortOption(value);
    setPage(1);
  }

  function handlePageSizeChange(size: number) {
    setPageSize(size);
    setPage(1);
  }

  function handleSelectReview(review: AdminReview) {
    setSelectedReviewId(review.id);
  }

  function handleCloseReview() {
    setSelectedReviewId(null);
  }

  return {
    reviews,
    overview,
    isReadOnly,

    search,
    visibilityFilter,
    ratingFilter,
    sortOption,

    filteredReviews,
    sortedReviews,
    paginatedReviews,

    currentPage,
    pageSize,
    totalPages,

    selectedReview,

    isLoading: reviewsQuery.isLoading,
    isError: reviewsQuery.isError,
    error: reviewsQuery.error,
    refetch: reviewsQuery.refetch,
    isFetching: reviewsQuery.isFetching,

    handleSearchChange,
    handleVisibilityFilterChange,
    handleRatingFilterChange,
    handleSortChange,
    handlePageChange: setPage,
    handlePageSizeChange,
    handleSelectReview,
    handleCloseReview,
  };
}
