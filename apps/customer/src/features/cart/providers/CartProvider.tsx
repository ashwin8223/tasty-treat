"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import toast from "react-hot-toast";

import type { MenuItem } from "@/features/menu/types/menu";

// TYPES

type CartLine = {
  item: MenuItem;
  quantity: number;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  isHydrated: boolean;
  addItem: (item: MenuItem) => void;
  updateQuantity: (id: number, quantity: number) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
};

type CartProviderProps = {
  children: ReactNode;
};

// CONSTANTS

const CART_STORAGE_KEY = "tasty-treat-cart";

const MAX_ITEM_QUANTITY = 10;
const MAX_DISTINCT_ITEMS = 10;

// CART VALIDATION

function isValidMenuItem(item: unknown): item is MenuItem {
  if (item === null || typeof item !== "object") {
    return false;
  }

  const menuItem = item as Record<string, unknown>;

  const isValidCategory =
    menuItem.categories === null ||
    (typeof menuItem.categories === "object" &&
      menuItem.categories !== null &&
      "name" in menuItem.categories &&
      typeof menuItem.categories.name === "string" &&
      "cuisines" in menuItem.categories &&
      typeof menuItem.categories.cuisines === "object" &&
      menuItem.categories.cuisines !== null &&
      "name" in menuItem.categories.cuisines &&
      typeof menuItem.categories.cuisines.name === "string");

  return (
    typeof menuItem.id === "number" &&
    Number.isInteger(menuItem.id) &&
    menuItem.id > 0 &&
    typeof menuItem.name === "string" &&
    typeof menuItem.price === "number" &&
    Number.isFinite(menuItem.price) &&
    menuItem.price >= 0 &&
    (typeof menuItem.ingredients === "string" ||
      menuItem.ingredients === null) &&
    (typeof menuItem.description === "string" ||
      menuItem.description === null) &&
    (typeof menuItem.image === "string" || menuItem.image === null) &&
    typeof menuItem.dietaryType === "string" &&
    typeof menuItem.isFeatured === "boolean" &&
    typeof menuItem.isAvailable === "boolean" &&
    isValidCategory
  );
}

function isValidCartLine(line: unknown): line is CartLine {
  if (line === null || typeof line !== "object") {
    return false;
  }

  const cartLine = line as Record<string, unknown>;

  return (
    isValidMenuItem(cartLine.item) &&
    typeof cartLine.quantity === "number" &&
    Number.isInteger(cartLine.quantity) &&
    cartLine.quantity > 0 &&
    cartLine.quantity <= MAX_ITEM_QUANTITY
  );
}

// CART CONTEXT

const CartContext = createContext<CartContextValue | null>(null);

// CART PROVIDER

export function CartProvider({ children }: CartProviderProps) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // RESTORE CART FROM LOCAL STORAGE

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);

      if (storedCart) {
        const parsedCart: unknown = JSON.parse(storedCart);

        if (Array.isArray(parsedCart)) {
          const validLines = parsedCart.filter(isValidCartLine);

          // Restore only valid entries and retain the existing cart limits.
          // Unavailable items are intentionally retained.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setLines(validLines.slice(0, MAX_DISTINCT_ITEMS));
        }
      }
    } catch (error) {
      console.error("Failed to restore cart:", error);
    } finally {
      // Prevent the initial empty state from overwriting stored cart data.
      setIsHydrated(true);
    }
  }, []);

  // SAVE CART TO LOCAL STORAGE

  useEffect(() => {
    if (!isHydrated) return;

    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
    } catch (error) {
      console.error("Failed to save cart:", error);
    }
  }, [lines, isHydrated]);

  // ADD ITEM TO CART

  const addItem = useCallback(
    (item: MenuItem) => {
      const existingLine = lines.find((line) => line.item.id === item.id);

      if (existingLine && existingLine.quantity >= MAX_ITEM_QUANTITY) {
        toast("You can add up to 10 of this item per order.", {
          icon: "⚠️",
        });
        return;
      }

      if (!existingLine && lines.length >= MAX_DISTINCT_ITEMS) {
        toast("Your cart can contain up to 10 different items.", {
          icon: "⚠️",
        });
        return;
      }

      setLines((current) => {
        const found = current.find((line) => line.item.id === item.id);

        if (found) {
          if (found.quantity >= MAX_ITEM_QUANTITY) return current;

          return current.map((line) =>
            line.item.id === item.id
              ? { ...line, quantity: line.quantity + 1 }
              : line,
          );
        }

        if (current.length >= MAX_DISTINCT_ITEMS) return current;

        return [...current, { item, quantity: 1 }];
      });
    },
    [lines],
  );

  // UPDATE ITEM QUANTITY

  const updateQuantity = useCallback((id: number, quantity: number) => {
    if (!Number.isInteger(quantity)) return;

    if (quantity > MAX_ITEM_QUANTITY) {
      toast("You can add up to 10 of this item per order.", {
        icon: "⚠️",
      });
      return;
    }

    setLines((current) => {
      if (quantity <= 0) {
        return current.filter((line) => line.item.id !== id);
      }

      return current.map((line) =>
        line.item.id === id ? { ...line, quantity } : line,
      );
    });
  }, []);

  // REMOVE ITEM FROM CART

  const removeItem = useCallback(
    (id: number) =>
      setLines((current) => current.filter((line) => line.item.id !== id)),
    [],
  );

  // CLEAR CART

  const clearCart = useCallback(() => setLines([]), []);

  // CART CONTEXT VALUE

  const value = useMemo(
    () => ({
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      subtotal: lines.reduce(
        (sum, line) => sum + line.item.price * line.quantity,
        0,
      ),
      isHydrated,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [lines, isHydrated, addItem, updateQuantity, removeItem, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// CART HOOK

export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
