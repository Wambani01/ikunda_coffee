import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Pack } from "@/components/pack";
import { ProductBuy } from "@/components/buy";
import { deliveryNote, formatPrice, getProduct, products } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const related = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      <section className="section wrap product">
        <div className="stage big"><Pack product={product} /></div>
        <div>
          <p className="crumb"><Link href="/shop">Shop</Link> / {product.weight}</p>
          <h1>{product.name}</h1>
          <p className="price big">{formatPrice(product.price)}</p>
          <p>{product.description}</p>
          <p className="label">Weight</p>
          <nav className="sizes" aria-label="Pack size">
            {products.map((p) => (
              <Link key={p.slug} href={`/shop/${p.slug}`} replace scroll={false} aria-current={p.slug === product.slug ? "page" : undefined}>{p.weight}</Link>
            ))}
          </nav>
          <ProductBuy key={product.slug} slug={product.slug} name={product.name} />
          <div className="delivery">
            <h2>Delivery</h2>
            <p>{deliveryNote}</p>
          </div>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <header className="head"><h2>Other Sizes</h2></header>
          <ul className="related">
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={`/shop/${p.slug}`}>
                  <div className="stage"><Pack product={p} /></div>
                  <h3>{p.name}</h3>
                  <p className="price">{formatPrice(p.price)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
