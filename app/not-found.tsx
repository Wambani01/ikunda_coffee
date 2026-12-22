import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section wrap center">
      <h1>Page not found</h1>
      <p>The page you are looking for is not here.</p>
      <Link href="/shop" className="btn">Shop Coffee</Link>
    </section>
  );
}
