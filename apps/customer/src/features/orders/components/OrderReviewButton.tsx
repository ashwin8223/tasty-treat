"use client";

import { useState } from "react";
import { MessageSquareText } from "lucide-react";

import { MenuReviewsDialog } from "@/features/menu/components/MenuReviewsDialog";

type OrderReviewButtonProps = {
  menuItemId: number;
  menuItemName: string;
};

export function OrderReviewButton({
  menuItemId,
  menuItemName,
}: OrderReviewButtonProps) {
  const [isReviewsOpen, setIsReviewsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsReviewsOpen(true)}
        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-accent transition-opacity hover:opacity-75"
      >
        <MessageSquareText size={14} />
        Write a review
      </button>

      {isReviewsOpen && (
        <MenuReviewsDialog
          menuItemId={menuItemId}
          menuItemName={menuItemName}
          onClose={() => setIsReviewsOpen(false)}
        />
      )}
    </>
  );
}
