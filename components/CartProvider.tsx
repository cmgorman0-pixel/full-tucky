"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import CartDrawer from "@/components/CartDrawer";

/**
 * The cart lives in this browser only (localStorage). It holds what to show —
 * name, photo, the price seen when it was added — but checkout never trusts
 * those: the server looks every line up in the catalog again and charges the
 * catalog's price.
 */
export type CartLine = {
  slug: string;
  name: string;
  priceCents: number;
  image?: string;
  size?: string;
  qty: number;
};

export const MAX_QTY_PER_LINE = 10;
const STORAGE_KEY = "fulltucky:cart:v1";

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotalCents: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (line: Omit<CartLine, "qty">, qty?: number) => void;
  setQty: (slug: string, size: string | undefined, qty: number) => void;
  remove: (slug: string, size: string | undefined) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const same = (l: CartLine, slug: string, size?: string) =>
  l.slug === slug && (l.size ?? "") === (size ?? "");

function readStored(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (l): l is CartLine =>
          !!l &&
          typeof l.slug === "string" &&
          typeof l.name === "string" &&
          typeof l.priceCents === "number" &&
          typeof l.qty === "number"
      )
      .map((l) => ({ ...l, qty: Math.min(Math.max(Math.trunc(l.qty), 1), MAX_QTY_PER_LINE) }));
  } catch {
    return [];
  }
}

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Load once on the client; the server render always starts with an empty cart.
  useEffect(() => {
    setLines(readStored());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Private browsing or a full disk: the cart still works for this visit.
    }
  }, [lines, ready]);

  const add = useCallback((line: Omit<CartLine, "qty">, qty = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => same(l, line.slug, line.size));
      if (existing) {
        return prev.map((l) =>
          l === existing
            ? { ...l, ...line, qty: Math.min(l.qty + qty, MAX_QTY_PER_LINE) }
            : l
        );
      }
      return [...prev, { ...line, qty: Math.min(Math.max(qty, 1), MAX_QTY_PER_LINE) }];
    });
    setIsOpen(true);
  }, []);

  const setQty = useCallback((slug: string, size: string | undefined, qty: number) => {
    setLines((prev) =>
      qty < 1
        ? prev.filter((l) => !same(l, slug, size))
        : prev.map((l) =>
            same(l, slug, size) ? { ...l, qty: Math.min(Math.trunc(qty), MAX_QTY_PER_LINE) } : l
          )
    );
  }, []);

  const remove = useCallback((slug: string, size: string | undefined) => {
    setLines((prev) => prev.filter((l) => !same(l, slug, size)));
  }, []);

  const clear = useCallback(() => setLines([]), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotalCents: lines.reduce((n, l) => n + l.priceCents * l.qty, 0),
      isOpen,
      open,
      close,
      add,
      setQty,
      remove,
      clear,
    }),
    [lines, isOpen, open, close, add, setQty, remove, clear]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
