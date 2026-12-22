import Link from "next/link";
import { Logo } from "./logo";
import { Socials } from "./socials";
import { site, whatsappLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap cols">
        <div>
          <Logo />
          <p>{site.description}</p>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <Link href="/shop">Shop</Link>
          <Link href="/about">Our Story</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/cart">Cart</Link>
        </nav>
        <div>
          <h2>Contact</h2>
          <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          {site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <span>Email coming soon</span>}
          <span>{site.location}</span>
        </div>
        <div>
          <h2>Follow</h2>
          <Socials />
        </div>
      </div>
      <p className="wrap copy">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  );
}
