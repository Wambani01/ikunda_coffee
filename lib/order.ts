import { formatPrice, type Product } from "./products";
import { whatsappLink } from "./site";

/** WhatsApp link with the order already written out. */
export function orderLink(lines: { product: Product; qty: number }[]) {
  const subtotal = lines.reduce((n, l) => n + l.product.price * l.qty, 0);
  return whatsappLink(
    [
      "Hello Ikunda Coffee, I would like to order:",
      "",
      ...lines.map((l) => `• ${l.qty} × ${l.product.name} (${formatPrice(l.product.price * l.qty)})`),
      "",
      `Subtotal: ${formatPrice(subtotal)}`,
      "",
      "My name and delivery address:",
    ].join("\n"),
  );
}
