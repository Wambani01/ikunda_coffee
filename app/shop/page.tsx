import type { Metadata } from "next";
import { Gallery } from "@/components/gallery";
import { ProductBuy } from "@/components/buy";
import { deliveryNote, formatPrice, product } from "@/lib/products";

export const metadata: Metadata = { title: "Shop Coffee", description: product.description };

export default function Shop() {
  return (
    <section className="section wrap product">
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
