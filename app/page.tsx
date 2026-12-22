import Link from "next/link";
import { Photo } from "@/components/photo";
import { ProductGrid } from "@/components/product-grid";
import { images } from "@/lib/images";

const reasons = [
  ["Tanzanian Origins", "Celebrating coffee from Tanzania."],
  ["Quality First", "A focus on delivering a quality coffee experience."],
  ["Rich Aroma", "The distinctive pleasure of coffee in every cup."],
  ["Made for Every Moment", "For everyday enjoyment and special occasions."],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <Photo img={images.hero} className="hero-bg" sizes="100vw" priority />
        <div className="wrap hero-copy">
          <h1>Experience the Taste of Tanzania.</h1>
          <p>Discover the richness, aroma and authentic character of Tanzanian coffee, carefully brought to your cup.</p>
          <div className="actions">
            <Link href="/shop" className="btn light">Shop Coffee</Link>
            <Link href="/about" className="btn outline-light">Discover Our Story</Link>
          </div>
        </div>
      </section>

      <section className="section wrap split">
        <Photo img={images.intro} className="tall" />
        <div>
          <h2>Rooted in Tanzania. Made for Coffee Lovers.</h2>
          <p>Ikunda Coffee is a Tanzanian coffee brand with a simple aim: to bring the richness of coffee from our country to your cup, and to make every part of that experience feel considered.</p>
          <Link href="/about" className="link">About Ikunda</Link>
        </div>
      </section>

      <section className="section tint" id="collection">
        <div className="wrap">
          <header className="head">
            <h2>Our Coffee Collection</h2>
            <p>One coffee, three sizes. Choose the pack that suits your table.</p>
          </header>
          <ProductGrid />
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
            <Photo img={images.brew} />
            <Photo img={images.cup} />
            <Photo img={images.moment} />
          </div>
        </div>
      </section>

      <section className="section wrap split reverse">
        <Photo img={images.origin} className="tall" />
        <div>
          <h2>Our Story</h2>
          <p>Coffee is part of Tanzania’s landscape and daily life. Ikunda Coffee is our way of sharing it, with care for the cup and respect for where it comes from.</p>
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
