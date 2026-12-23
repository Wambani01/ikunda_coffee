"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MAX_QTY, useCart } from "./cart";
import { WhatsAppIcon } from "./whatsapp";
import { orderLink } from "@/lib/order";
import { product } from "@/lib/products";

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

export function ProductBuy() {
  const [qty, setQty] = useState(1);
  const { count } = useCart();
  return (
    <div className="buy">
      <Qty value={qty} onChange={setQty} label={product.name} />
      <div className="actions">
        <a className="btn" href={orderLink([{ product, qty }])} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Order on WhatsApp</a>
        <AddToCart slug={product.slug} qty={qty} className="btn ghost" />
      </div>
      {count > 0 && <Link href="/cart" className="link">View cart ({count})</Link>}
    </div>
  );
}
