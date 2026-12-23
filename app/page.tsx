import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { ProductBuy } from "@/components/buy";
import { formatPrice, product } from "@/lib/products";
import { images } from "@/lib/images";

const reasons = [
  ["Tanzanian Origins", "Celebrating coffee from Tanzania."],
  ["Quality First", "A focus on delivering a quality coffee experience."],
  ["Rich Aroma", "The distinctive pleasure of coffee in every cup."],
  ["Made for Every Moment", "For everyday enjoyment and special occasions."],
];

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>Experience the Taste of Tanzania.</h1>
            <p>Discover the richness, aroma and authentic character of Tanzanian coffee, carefully brought to your cup.</p>
            <div className="actions">
              <Link href="/shop" className="btn light">Shop Coffee</Link>
              <Link href="/about" className="btn outline-light">Discover Our Story</Link>
            </div>
          </div>
          <Photo img={images.packFront} className="square" priority />
        </div>
      </section>

      <section className="section wrap split">
        <Photo img={images.latte} className="tall" />
        <div>
          <h2>Rooted in Tanzania. Made for Coffee Lovers.</h2>
          <p>Ikunda Coffee is a Tanzanian coffee brand with a simple aim: to bring the richness of coffee from our country to your cup, and to make every part of that experience feel considered.</p>
          <Link href="/about" className="link">About Ikunda</Link>
        </div>
      </section>

      <section className="section tint" id="collection">
        <div className="wrap product">
          <Photo img={images.twoPacks} className="tall" />
          <div>
            <h2>Our Coffee</h2>
            <h3>{product.name}</h3>
            <p className="price big">{formatPrice(product.price)}</p>
            <p>{product.description}</p>
            <ProductBuy />
          </div>
        </div>
      </section>

      <section className="section wrap">
        <header className="head"><h2>Why Ikunda Coffee?</h2></header>
        <ul className="reasons">
          {reasons.map(([title, text], i) => (
            <li key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ul>
      </section>

      <section className="section dark">
        <div className="wrap">
          <header className="head">
            <h2>Make Every Cup Matter.</h2>
            <p>From the bean to the brew to the first sip, at home or in your favourite café.</p>
          </header>
          <div className="mosaic">
            <Photo img={images.cafe} />
            <Photo img={images.basket} />
            <Photo img={images.inHand} />
          </div>
        </div>
      </section>

      <section className="section wrap split reverse">
        <Photo img={images.packBack} className="square" />
        <div>
          <h2>Our Story</h2>
          <p>Our coffee is grown by local smallholder farmers on Mount Kilimanjaro, in volcanic soil and shaded by banana plants. Each cup is made for shared moments and time well spent.</p>
          <Link href="/about" className="btn ghost">Read Our Story</Link>
        </div>
      </section>

      <section className="section cta">
        <div className="wrap">
          <h2>Your Next Favourite Cup Starts Here.</h2>
          <Link href="/shop" className="btn light">Explore Our Coffee</Link>
        </div>
      </section>
    </>
  );
}
