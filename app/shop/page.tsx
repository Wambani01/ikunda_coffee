import type { Metadata } from "next";
import { Gallery } from "@/components/gallery";
import { ProductBuy } from "@/components/buy";
import { JsonLd } from "@/components/json-ld";
import { page } from "@/lib/seo";
import { site } from "@/lib/site";
import { deliveryNote, formatPrice, product } from "@/lib/products";

export const metadata: Metadata = page(
  "Buy Kilimanjaro Arabica Coffee, 250g",
  `${product.name}: 100% Arabica from Kilimanjaro, ${formatPrice(product.price)}. Order on WhatsApp.`,
  "/shop",
);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.name,
  description: product.description,
  image: product.photos.map((p) => `${site.url}${p.src}`),
  brand: { "@type": "Brand", name: site.name },
  weight: { "@type": "QuantitativeValue", value: 250, unitCode: "GRM" },
  offers: {
    "@type": "Offer",
    price: product.price,
    priceCurrency: "TZS",
    availability: "https://schema.org/InStock",
    url: `${site.url}/shop`,
  },
};

export default function Shop() {
  return (
    <section className="section wrap product">
      <JsonLd data={jsonLd} />
      <Gallery photos={product.photos} />
      <div>
        <p className="crumb">Shop</p>
        <h1>{product.name}</h1>
        <p className="price big">{formatPrice(product.price)}</p>
        <p>{product.description}</p>
        <ProductBuy />
        <div className="delivery">
          <h2>Delivery</h2>
          <p>{deliveryNote} Tell us there which roast and grind you would like.</p>
        </div>
      </div>
    </section>
  );
}
