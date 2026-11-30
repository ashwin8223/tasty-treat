"use client";

import CartItem from "./CartItem";
import type { CartLine } from "../types/cart";

type CartItemListProps = {
  lines: CartLine[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
};

export default function CartItemList({
  lines,
  onUpdateQuantity,
  onRemoveItem,
}: CartItemListProps) {
  return (
    <div className="border-t border-line">
      {lines.map((line) => (
        <CartItem
          key={line.item.id}
          line={line}
          onUpdateQuantity={onUpdateQuantity}
          onRemoveItem={onRemoveItem}
        />
      ))}
    </div>
  );
}
