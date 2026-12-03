import type { Metadata } from "next";
import { CartClient } from "@/features/cart";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description:
    "Review the items in your Tasty Treat shopping cart, update quantities and proceed to checkout when you're ready to order.",
};

export default function CartPage() {
  return <CartClient />;
}
