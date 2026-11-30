"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartLine } from "../types/cart";

type CartItemProps = {
  line: CartLine;
  onUpdateQuantity: (id: CartLine["item"]["id"], quantity: number) => void;
  onRemoveItem: (id: CartLine["item"]["id"]) => void;
};

export default function CartItem({
  line,
  onUpdateQuantity,
  onRemoveItem,
}: CartItemProps) {
  const { item, quantity } = line;

  return (
    <article className="flex items-center gap-4.25 border-b border-line py-4.5 max-[700px]:flex-wrap">
      <div className="relative h-20.5 w-23 shrink-0 overflow-hidden rounded-lg bg-surface">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="100px"
            className="object-cover"
          />
        ) : (
          <span>No image</span>
        )}
      </div>

      <div className="flex-1 max-[700px]:min-w-[calc(100%-120px)]">
        <h3 className="mt-0 mb-1.25 text-[13px]">{item.name}</h3>

        <p className="mt-0 mb-2 text-[10px] text-muted">{item.description}</p>

        <strong className="text-[12px]">
          ${(item.price * quantity).toFixed(2)}
        </strong>
      </div>

      <div className="flex items-center gap-3 rounded-[30px] border border-line p-1.5 max-[700px]:ml-27">
        <button
          type="button"
          className="grid place-items-center border-0 bg-transparent text-[#d4d7d0] transition-colors hover:text-accent"
          onClick={() => onUpdateQuantity(item.id, quantity - 1)}
          aria-label={`Decrease quantity of ${item.name}`}
        >
          <Minus size={14} />
        </button>

        <span className="text-[11px] tabular-nums">{quantity}</span>

        <button
          type="button"
          className="grid place-items-center border-0 bg-transparent text-[#d4d7d0] transition-colors hover:text-accent"
          onClick={() => onUpdateQuantity(item.id, quantity + 1)}
          aria-label={`Increase quantity of ${item.name}`}
        >
          <Plus size={14} />
        </button>
      </div>

      <button
        type="button"
        className="grid place-items-center border-0 bg-transparent text-[#92978f] transition-colors hover:text-[#ef6b5b] max-[700px]:ml-auto"
        onClick={() => onRemoveItem(item.id)}
        aria-label={`Remove ${item.name} from cart`}
      >
        <Trash2 size={17} />
      </button>
    </article>
  );
}
