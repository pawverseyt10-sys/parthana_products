"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { resolveLine } from "@/data/catalog";

const STORAGE_KEY = "parthana-order-v1";

export type CartItem = {
  key: string;
  productId: string;
  sizeId: string;
  qty: number;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  addItem: (productId: string, sizeId: string) => void;
  setQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const listeners = new Set<() => void>();
let memory = "[]";

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as CartItem;
  return (
    typeof item.key === "string" &&
    typeof item.productId === "string" &&
    typeof item.sizeId === "string" &&
    typeof item.qty === "number" &&
    item.qty > 0 &&
    resolveLine(item) !== null
  );
}

function readStorage() {
  if (typeof window === "undefined") return memory;
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return memory;
  }
}

function writeStorage(value: string) {
  memory = value;
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Keep the in-memory order when storage is blocked.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function parseItems(raw: string): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isCartItem);
  } catch {
    return [];
  }
}

function updateItems(recipe: (current: CartItem[]) => CartItem[]) {
  const next = recipe(parseItems(readStorage()));
  writeStorage(JSON.stringify(next));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, readStorage, () => "[]");
  const items = useMemo(() => parseItems(raw), [raw]);
  const [open, setOpen] = useState(false);

  const addItem = useCallback((productId: string, sizeId: string) => {
    const key = `${productId}:${sizeId}`;
    updateItems((current) => {
      const existing = current.find((item) => item.key === key);
      if (existing) {
        return current.map((item) =>
          item.key === key ? { ...item, qty: Math.min(99, item.qty + 1) } : item,
        );
      }
      return [...current, { key, productId, sizeId, qty: 1 }];
    });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    updateItems((current) => {
      if (qty <= 0) return current.filter((item) => item.key !== key);
      const next = Math.min(99, Math.floor(qty));
      return current.map((item) => (item.key === key ? { ...item, qty: next } : item));
    });
  }, []);

  const removeItem = useCallback((key: string) => {
    updateItems((current) => current.filter((item) => item.key !== key));
  }, []);

  const clear = useCallback(() => writeStorage("[]"), []);

  const count = items.reduce((sum, item) => sum + item.qty, 0);

  const value = useMemo(
    () => ({ items, count, open, setOpen, addItem, setQty, removeItem, clear }),
    [items, count, open, addItem, setQty, removeItem, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used within CartProvider");
  return value;
}
