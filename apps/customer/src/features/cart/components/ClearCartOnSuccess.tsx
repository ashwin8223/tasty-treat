"use client";

import { useEffect } from "react";
import { useCart } from "../providers/CartProvider";

export default function ClearCartOnSuccess() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return null;
}
