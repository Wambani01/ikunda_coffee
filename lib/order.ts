import { formatPrice, type Product } from "./products";

export type Customer = { name: string; phone: string; email: string; city: string; address: string; notes: string };

export function orderMessage(lines: { product: Product; qty: number }[], c: Customer) {
  const unpriced = lines.some((l) => l.product.price === null);
  const subtotal = lines.reduce((n, l) => n + (l.product.price ?? 0) * l.qty, 0);
  return [
    "Hello Ikunda Coffee, I would like to order:",
    "",
    ...lines.map((l) => `• ${l.qty} × ${l.product.name}${l.product.price === null ? "" : ` (${formatPrice(l.product.price * l.qty)})`}`),
    "",
    `Subtotal: ${unpriced ? "please confirm" : formatPrice(subtotal)}`,
    "",
    `Name: ${c.name}`,
    `Phone: ${c.phone}`,
    c.email ? `Email: ${c.email}` : null,
    `Town / city: ${c.city}`,
    `Delivery address: ${c.address}`,
    c.notes ? `Notes: ${c.notes}` : null,
  ].filter((l) => l !== null).join("\n");
}
