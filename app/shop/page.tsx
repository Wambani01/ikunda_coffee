import type { Metadata } from "next";
import { ProductGrid } from "@/components/product-grid";
import { deliveryNote } from "@/lib/products";

export const metadata: Metadata = { title: "Shop Coffee" };

export default function Shop() {
  return (
    <section className="section wrap">
      <header className="head">
        <h1>Shop Coffee</h1>
        <p>Ikunda Coffee from Tanzania in 250g, 500g and 1kg packs.</p>
      </header>
      <ProductGrid />
      <p className="note center">{deliveryNote} Pack images are temporary mock-ups.</p>
    </section>
  );
}
