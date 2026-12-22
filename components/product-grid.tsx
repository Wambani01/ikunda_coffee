import Link from "next/link";
import { formatPrice, products } from "@/lib/products";
import { Pack } from "./pack";
import { AddToCart } from "./buy";

export function ProductGrid() {
  return (
    <ul className="products">
      {products.map((p) => (
        <li key={p.slug}>
          <Link href={`/shop/${p.slug}`} className="stage" aria-label={`View ${p.name}`}>
            <Pack product={p} />
          </Link>
          <div className="meta">
            <h3><Link href={`/shop/${p.slug}`}>{p.name}</Link></h3>
            <p className="weight">{p.weight}</p>
            <p>{p.short}</p>
            <p className="price">{formatPrice(p.price)}</p>
          </div>
          <AddToCart slug={p.slug} />
        </li>
      ))}
    </ul>
  );
}
