import Image from "next/image";
import type { Product } from "@/lib/products";

// Temporary pack mock-up. Set `image` on a product in lib/products.ts to show the real photograph.
export function Pack({ product, className = "" }: { product: Product; className?: string }) {
  const s = product.bagScale;
  if (product.image) {
    return (
      <div className={`pack ${className}`}>
        <Image src={product.image} alt={`${product.name} pack`} fill sizes="(max-width: 800px) 100vw, 40vw" />
      </div>
    );
  }
  const id = `g-${product.slug}`;
  return (
    <div className={`pack ${className}`}>
      <svg viewBox="0 0 400 500" role="img" aria-label={`${product.name} pack (mock-up)`}>
        <defs>
          <linearGradient id={id} x1="0" x2="1">
            <stop offset="0" stopColor="#1c100a" />
            <stop offset="0.18" stopColor="#4a2e1d" />
            <stop offset="0.5" stopColor="#3a2316" />
            <stop offset="0.86" stopColor="#2c1a10" />
            <stop offset="1" stopColor="#150c07" />
          </linearGradient>
          <radialGradient id={`${id}-s`}>
            <stop offset="0" stopColor="#000" stopOpacity="0.35" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="200" cy="462" rx={170 * s} ry="18" fill={`url(#${id}-s)`} />
        <g transform={`translate(200 462) scale(${s}) translate(-200 -462)`}>
          <path d="M82 66 L318 66 L322 108 C336 220 344 350 336 446 Q336 462 318 462 L82 462 Q64 462 64 446 C56 350 64 220 78 108 Z" fill={`url(#${id})`} />
          <rect x="82" y="40" width="236" height="30" rx="3" fill={`url(#${id})`} />
          <path d="M82 70 H318 M84 96 H316" stroke="#000" strokeOpacity="0.35" strokeWidth="2" />
          <path d="M84 73 H316 M86 99 H314" stroke="#fff" strokeOpacity="0.12" />
          <rect x="108" y="170" width="184" height="236" fill="#f6f0e6" />
          <rect x="116" y="178" width="168" height="220" fill="none" stroke="#3a2316" strokeWidth="0.8" />
          <g transform="translate(200 208) rotate(30)">
            <ellipse rx="9" ry="13" fill="#3a2316" />
            <path d="M0 -13 C-6 -4 6 4 0 13" stroke="#f6f0e6" strokeWidth="2" fill="none" />
          </g>
          <g textAnchor="middle" fill="#140d08">
            <text x="200" y="268" fontFamily="var(--serif)" fontSize="38" letterSpacing="3">IKUNDA</text>
            <text x="200" y="291" fontFamily="var(--sans)" fontSize="12" letterSpacing="7">COFFEE</text>
            <line x1="170" x2="230" y1="312" y2="312" stroke="#3a2316" />
            <text x="200" y="338" fontFamily="var(--sans)" fontSize="11" letterSpacing="3">TANZANIA</text>
            <text x="200" y="380" fontFamily="var(--serif)" fontSize="28">{product.weight}</text>
          </g>
        </g>
      </svg>
    </div>
  );
}
