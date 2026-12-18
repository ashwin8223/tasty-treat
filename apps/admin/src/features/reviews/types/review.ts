export type ReviewVisibilityFilter = "all" | "published" | "hidden";

export type ReviewRatingFilter = "all" | 1 | 2 | 3 | 4 | 5;

export type ReviewSortOption = "newest" | "oldest" | "highest" | "lowest";

export type ReviewAccess = "full" | "read_only";

export type AdminReview = {
  id: number;
  createdAt: string;
  updatedAt: string;
  orderId: number;
  orderNumber: string | null;
  menuItemId: number;
  menuItemName: string | null;
  customerId: number | null;
  customerName: string | null;
  customerEmail: string | null;
  rating: number;
  comment: string | null;
  isVisible: boolean;
};

export type ReviewRatingDistribution = {
  rating: 1 | 2 | 3 | 4 | 5;
  count: number;
  percentage: number;
};

export type ReviewsOverview = {
  totalReviews: number;
  publishedReviews: number;
  hiddenReviews: number;
  averageRating: number;
  lowRatedReviews: number;
  ratingDistribution: ReviewRatingDistribution[];
};

export type ReviewsResult = {
  access: ReviewAccess;
  reviews: AdminReview[];
  overview: ReviewsOverview;
};
