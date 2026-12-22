"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./logo";
import { useCart } from "./cart";

const links = [["/", "Home"], ["/shop", "Shop"], ["/about", "Our Story"], ["/contact", "Contact"]];

export function Header() {
  const path = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const current = (href: string) => (href === "/" ? path === "/" : path.startsWith(href)) ? "page" : undefined;

  return (
    <header className="header">
      <div className="wrap bar">
        <Logo />
        <nav id="menu" className={open ? "open" : ""} aria-label="Main">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={current(href)} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
        <Link href="/cart" className="cart-link" aria-label={`Shopping cart, ${count} items`}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8Zm4 0V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          <span className="badge">{count}</span>
        </Link>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
