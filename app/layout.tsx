import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/jost";
import "./globals.css";
import { CartProvider } from "@/components/cart";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppFloat } from "@/components/whatsapp";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";

const description =
  "Buy Ikunda Coffee: 100% Arabica from Mount Kilimanjaro, Tanzania. 250g pack at TSh 15,000, order on WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Ikunda Coffee | Kilimanjaro Arabica Coffee from Tanzania", template: "%s | Ikunda Coffee" },
  description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, locale: "en_TZ" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#24150c" };

const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/apple-icon.png`,
      email: site.email,
      telephone: site.phone,
      address: { "@type": "PostalAddress", addressCountry: "TZ" },
      sameAs: site.socials.map((s) => s.url).filter(Boolean),
    },
    { "@type": "WebSite", name: site.name, url: site.url, publisher: { "@id": `${site.url}/#organization` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={organization} />
        <a href="#main" className="skip">Skip to content</a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </CartProvider>
      </body>
    </html>
  );
}
