// The one pack currently on sale. Prices are in Tanzanian shillings.
import { images } from "./images";

export const product = {
  slug: "250g",
  name: "Ikunda Coffee – 250g",
  weight: "250g",
  price: 15000,
  short: "100% Arabica from Kilimanjaro.",
  description:
    "100% Arabica from the slopes of Mount Kilimanjaro, grown and harvested by local smallholder farmers. Magic of flavors and aroma, good to the last sip.",
  photos: [images.packFront, images.packBack, images.packClose, images.twoPacks],
};

export type Product = typeof product;
export const products: Product[] = [product];

export const deliveryNote = "Delivery areas, fees and times are confirmed with you on WhatsApp.";

export function formatPrice(price: number) {
  return `TSh ${price.toLocaleString("en-US")}`;
}
