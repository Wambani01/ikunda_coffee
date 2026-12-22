import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { images } from "@/lib/images";

export const metadata: Metadata = { title: "Our Story" };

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
        <Photo img={images.origin} className="wide" sizes="100vw" priority />
      </section>
      {founderStory && <section className="section wrap narrow"><h2>How We Began</h2><p>{founderStory}</p></section>}
      <section className="section wrap split">
        <div>
          <h2>Tanzanian Coffee Heritage</h2>
          <p>Tanzania has grown coffee for generations, from the slopes of Kilimanjaro and Mount Meru to the Southern Highlands. It is a crop tied to the livelihoods of many families, and a source of national pride.</p>
          <p>Ikunda is proud to carry a little of that heritage into homes, offices and cafés.</p>
        </div>
        <Photo img={images.intro} className="tall" />
      </section>
      <section className="section tint">
        <div className="wrap values">
          <div><h2>Our Philosophy</h2><p>Keep it simple. Good coffee needs little decoration: honest presentation, clear choices and a warm welcome.</p></div>
          <div><h2>Commitment to Quality</h2><p>We focus on delivering a quality coffee experience, from the pack you receive to the service when you order. Tell us what you think; we listen.</p></div>
        </div>
      </section>
      <section className="section wrap split reverse">
        <Photo img={images.brew} className="tall" />
        <div>
          <h2>Make Every Cup Matter.</h2>
          <p>A morning ritual, a break at work, a visit from friends. Coffee is at its best when we give it a moment.</p>
          <Link href="/shop" className="btn">Shop Coffee</Link>
        </div>
      </section>
    </>
  );
}
