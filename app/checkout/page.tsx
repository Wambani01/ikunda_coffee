import type { Metadata } from "next";
import { Checkout } from "@/components/checkout";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <section className="section wrap">
      <header className="head"><h1>Checkout</h1></header>
      <Checkout />
    </section>
  );
}
