"use client";

import React, { createContext, useContext, useCallback, useMemo, useState, useEffect } from "react";
import type { CartItem, Product } from "@/lib/types";

interface CartContextValue {
  items: CartItem[];
  addItem: (product: Product, denomination: number, quantity?: number) => void;
  removeItem: (productId: string, denomination: number) => void;
  updateQuantity: (productId: string, denomination: number, quantity: number) => void;
  totalUsd: number;
  itemCount: number;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "crypto-shop-cart";

function loadCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setItems(loadCart());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveCart(items);
  }, [items, hydrated]);

  const addItem = useCallback((product: Product, denomination: number, quantity = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.product.id === product.id && i.denomination === denomination
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { product, denomination, quantity }];
    });
  }, []);

  const removeItem = useCallback((productId: string, denomination: number) => {
    setItems((prev) =>
      prev.filter((i) => !(i.product.id === productId && i.denomination === denomination))
    );
  }, []);

  const updateQuantity = useCallback((productId: string, denomination: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, denomination);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.product.id === productId && i.denomination === denomination
          ? { ...i, quantity }
          : i
      )
    );
  }, [removeItem]);

  const totalUsd = useMemo(
    () => items.reduce((sum, i) => sum + i.denomination * i.quantity, 0),
    [items]
  );
  const itemCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      addItem,
      removeItem,
      updateQuantity,
      totalUsd,
      itemCount,
      clearCart,
    }),
    [items, addItem, removeItem, updateQuantity, totalUsd, itemCount, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
