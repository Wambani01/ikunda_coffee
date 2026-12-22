"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { products, type Product } from "@/lib/products";

type Line = { product: Product; qty: number };
type Cart = {
  ready: boolean;
  lines: Line[];
  count: number;
  subtotal: number;
  unpriced: boolean; // true when a line has no published price
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const KEY = "ikunda-cart";
export const MAX_QTY = 99;
const clamp = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.floor(n) || 1));
const Ctx = createContext<Cart | null>(null);

function read(): Record<string, number> {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || "{}");
    return Object.fromEntries(
      products.filter((p) => Number(data?.[p.slug]) > 0).map((p) => [p.slug, clamp(Number(data[p.slug]))]),
    );
  } catch {
    return {};
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setItems(read());
    setReady(true);
    const sync = (e: StorageEvent) => e.key === KEY && setItems(read());
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const value = useMemo<Cart>(() => {
    const update = (fn: (prev: Record<string, number>) => Record<string, number>) =>
      setItems((prev) => {
        const next = fn(prev);
        try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
        return next;
      });
    const lines = products.filter((p) => items[p.slug]).map((product) => ({ product, qty: items[product.slug] }));
    return {
      ready,
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + (l.product.price ?? 0) * l.qty, 0),
      unpriced: lines.some((l) => l.product.price === null),
      add: (slug, qty = 1) => update((p) => ({ ...p, [slug]: clamp((p[slug] ?? 0) + qty) })),
      setQty: (slug, qty) => update((p) => ({ ...p, [slug]: clamp(qty) })),
      remove: (slug) => update(({ [slug]: _, ...rest }) => rest),
      clear: () => update(() => ({})),
    };
  }, [items, ready]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const cart = useContext(Ctx);
  if (!cart) throw new Error("useCart must be used inside CartProvider");
  return cart;
}
