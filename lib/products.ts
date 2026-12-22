// The three packs. To publish a price, replace `null` with a number in Tanzanian shillings, e.g. price: 12000
export type Product = {
  slug: string;
  name: string;
  weight: string;
  price: number | null;
  short: string;
  description: string;
  bagScale: number; // relative size of the pack in artwork
  image?: string; // path to a real pack photo in /public, e.g. "/images/pack-250g.jpg"
};

export const products: Product[] = [
  {
    slug: "250g", name: "Ikunda Coffee – 250g", weight: "250g", price: null, bagScale: 0.78,
    short: "A compact pack for your first taste, or for one.",
    description: "Ikunda Coffee from Tanzania in our smallest pack. A good way to get to know the coffee, or to give it to someone who loves a good cup.",
  },
  {
    slug: "500g", name: "Ikunda Coffee – 500g", weight: "500g", price: null, bagScale: 0.89,
    short: "The everyday pack for the home kitchen.",
    description: "Ikunda Coffee from Tanzania in a pack sized for daily brewing at home or at the office.",
  },
  {
    slug: "1kg", name: "Ikunda Coffee – 1kg", weight: "1kg", price: null, bagScale: 1,
    short: "For busy households, offices and cafés.",
    description: "Our largest pack of Ikunda Coffee from Tanzania, for households that brew often, shared workplaces and cafés.",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const deliveryNote =
  "Delivery areas, fees and times are confirmed with you on WhatsApp after you send your order.";

export function formatPrice(price: number | null) {
  return price === null ? "Price on request" : `TZS ${price.toLocaleString("en-US")}`;
}
