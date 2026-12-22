import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";

export const metadata: Metadata = { title: "Your Cart" };

export default function CartPage() {
  return (
    <section className="section wrap">
      <header className="head"><h1>Your Cart</h1></header>
      <CartView />
    </section>
  );
}
