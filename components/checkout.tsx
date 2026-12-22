"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "./cart";
import { Totals } from "./cart-view";
import { orderMessage, type Customer } from "@/lib/order";
import { paymentMethods } from "@/lib/payments";
import { site, whatsappLink } from "@/lib/site";

export function Checkout() {
  const { ready, lines, clear } = useCart();
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [done, setDone] = useState(false);

  if (!ready) return <p className="center">Loading your order…</p>;
  if (done) return <div className="center"><p>Thank you. We will reply on WhatsApp to confirm your order.</p><Link href="/shop" className="btn">Back to the shop</Link></div>;
  if (!lines.length) return <div className="center"><p>Your cart is empty.</p><Link href="/shop" className="btn">Shop Coffee</Link></div>;

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as unknown as Customer;
    const text = orderMessage(lines, data);
    setMessage(text);
    setCopied(false);
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="two cart">
      <form className="form" onSubmit={submit} onChange={() => setMessage("")}>
        <h2>Contact</h2>
        <label>Full name<input name="name" required autoComplete="name" /></label>
        <label>Phone number<input name="phone" type="tel" required autoComplete="tel" placeholder="+255 7XX XXX XXX" pattern="\+?[0-9\s\-]{9,17}" title="Enter a phone number, for example +255 712 345 678" /></label>
        <label>Email (optional)<input name="email" type="email" autoComplete="email" /></label>
        <h2>Delivery</h2>
        <label>Town / city<input name="city" required autoComplete="address-level2" /></label>
        <label>Delivery address<textarea name="address" rows={3} required autoComplete="street-address" /></label>
        <label>Order notes (optional)<textarea name="notes" rows={2} /></label>
        <h2>Payment</h2>
        <fieldset>
          <legend className="sr">Payment method</legend>
          {paymentMethods.map((m) => (
            <label key={m.id} className={`pay${m.enabled ? "" : " off"}`}>
              <input type="radio" name="payment" value={m.id} disabled={!m.enabled} defaultChecked={m.enabled} />
              <span><strong>{m.label}</strong><small>{m.note}</small></span>
            </label>
          ))}
        </fieldset>
        <button type="submit" className="btn">Send Order on WhatsApp</button>
        <p className="note">Your order is placed only once you press send in WhatsApp. No payment is taken on this website.</p>
        {message && (
          <div className="sent" role="status">
            <h3>One more step: press send in WhatsApp</h3>
            <p><a className="link" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a></p>
            <p>No WhatsApp? <button type="button" className="link" onClick={() => navigator.clipboard.writeText(message).then(() => setCopied(true), () => setCopied(false))}>{copied ? "Order copied ✓" : "Copy your order"}</button> and text it to <a className="link" href={`sms:${site.phone}`}>{site.phoneDisplay}</a>.</p>
            <button type="button" className="btn ghost" onClick={() => { clear(); setDone(true); }}>I’ve sent it, clear my cart</button>
          </div>
        )}
      </form>
      <aside className="summary">
        <h2>Your Order</h2>
        <ul>{lines.map((l) => <li key={l.product.slug}><span>{l.qty} × {l.product.name}</span></li>)}</ul>
        <Totals />
        <Link href="/cart" className="link">Edit cart</Link>
      </aside>
    </div>
  );
}
