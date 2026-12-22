"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MAX_QTY, useCart } from "./cart";

export function Qty({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="qty" role="group" aria-label={`Quantity of ${label}`}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity">−</button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label="Increase quantity">+</button>
    </div>
  );
}

export function AddToCart({ slug, qty = 1, className = "btn" }: { slug: string; qty?: number; className?: string }) {
  const { add } = useCart();
  const [added, setAdded] = useState(0);
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(0), 2000);
    return () => clearTimeout(t);
  }, [added]);
  return (
    <button type="button" className={className} onClick={() => { add(slug, qty); setAdded((n) => n + 1); }}>
      <span aria-live="polite">{added ? "Added ✓" : "Add to Cart"}</span>
    </button>
  );
}

export function ProductBuy({ slug, name }: { slug: string; name: string }) {
  const [qty, setQty] = useState(1);
  const { add, count } = useCart();
  const router = useRouter();
  return (
    <div className="buy">
      <Qty value={qty} onChange={setQty} label={name} />
      <div className="actions">
        <AddToCart slug={slug} qty={qty} />
        <button type="button" className="btn ghost" onClick={() => { add(slug, qty); router.push("/checkout"); }}>Order Now</button>
      </div>
      {count > 0 && <Link href="/cart" className="link">View cart ({count})</Link>}
    </div>
  );
}
