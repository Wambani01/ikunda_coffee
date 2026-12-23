import type { Metadata } from "next";
import { page } from "@/lib/seo";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { images } from "@/lib/images";

export const metadata: Metadata = page(
  "Our Story: Coffee from Mount Kilimanjaro",
  "How Ikunda Coffee is grown by smallholder farmers on Mount Kilimanjaro, Tanzania, in volcanic soil and shaded by banana plants.",
  "/about",
);

// Add the founder's story and company history here when ready. An empty string hides the section.
const founderStory = "";

export default function About() {
  return (
    <>
      <section className="section wrap">
        <header className="head">
          <h1>Our Story</h1>
          <p>Ikunda Coffee is a Tanzanian coffee brand, made for people who enjoy a good cup and like to know where it comes from.</p>
        </header>
        <Photo img={images.basket} className="wide" sizes="100vw" priority />
      </section>
      {founderStory && <section className="section wrap narrow"><h2>How We Began</h2><p>{founderStory}</p></section>}
      <section className="section wrap split">
        <div>
          <h2>Tanzanian Coffee Heritage</h2>
          <p>Ikunda is Kilimanjaro’s coffee, where each cup embodies the joy of shared moments and the essence of time well spent.</p>
          <p>Sourced from the fertile land of Tanzania’s Mount Kilimanjaro, our 100% Arabica is grown and harvested by local smallholder farmers. Nestled in volcanic soils and shaded by banana plants, it carries a unique, aromatic character of the region.</p>
        </div>
        <Photo img={images.latte} className="tall" />
      </section>
      <section className="section tint">
        <div className="wrap values">
          <div><h2>Our Philosophy</h2><p>Keep it simple. Good coffee needs little decoration: honest presentation, clear choices and a warm welcome.</p></div>
          <div><h2>Commitment to Quality</h2><p>We focus on delivering a quality coffee experience, from the pack you receive to the service when you order. Tell us what you think; we listen.</p></div>
        </div>
      </section>
      <section className="section wrap split reverse">
        <Photo img={images.inHand} className="tall" />
        <div>
          <h2>Make Every Cup Matter.</h2>
          <p>A morning ritual, a break at work, a visit from friends. Coffee is at its best when we give it a moment.</p>
          <Link href="/shop" className="btn">Shop Coffee</Link>
        </div>
      </section>
    </>
  );
}
