"use client";
import Link from "next/link";
import { useCart } from "./cart";
import { Qty } from "./buy";
import { Pack } from "./pack";
import { formatPrice } from "@/lib/products";

export function Totals() {
  const { subtotal, unpriced } = useCart();
  return (
    <dl className="totals">
      <dt>Subtotal</dt>
      <dd>{unpriced ? "To be confirmed" : formatPrice(subtotal)}</dd>
      <dt>Delivery</dt>
      <dd>To be confirmed</dd>
    </dl>
  );
}

export function CartView() {
  const { ready, lines, setQty, remove } = useCart();
  if (!ready) return <p className="center">Loading your cart…</p>;
  if (!lines.length)
    return <div className="center"><p>Your cart is empty.</p><Link href="/shop" className="btn">Shop Coffee</Link></div>;

  return (
    <div className="two cart">
      <ul className="lines">
        {lines.map(({ product, qty }) => (
          <li key={product.slug}>
            <Link href={`/shop/${product.slug}`} className="stage thumb" aria-label={product.name}><Pack product={product} /></Link>
            <div>
              <h2>{product.name}</h2>
              <p>{formatPrice(product.price)}</p>
              <div className="line-actions">
                <Qty value={qty} onChange={(n) => setQty(product.slug, n)} label={product.name} />
                <button type="button" className="link" onClick={() => remove(product.slug)}>Remove</button>
              </div>
            </div>
            <p className="line-total">{product.price === null ? "—" : formatPrice(product.price * qty)}</p>
          </li>
        ))}
      </ul>
      <aside className="summary">
        <h2>Order Summary</h2>
        <Totals />
        <Link href="/checkout" className="btn">Checkout</Link>
        <Link href="/shop" className="link">Continue shopping</Link>
      </aside>
    </div>
  );
}
