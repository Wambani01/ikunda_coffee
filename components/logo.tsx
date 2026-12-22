import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Ikunda Coffee home">
      <svg viewBox="0 0 24 32" aria-hidden="true">
        <g transform="translate(12 16) rotate(30)">
          <ellipse rx="9" ry="13" fill="currentColor" />
          <path d="M0 -13 C-6 -4 6 4 0 13" stroke="var(--logo-cut)" strokeWidth="2" fill="none" />
        </g>
      </svg>
      <span>Ikunda<small>Coffee</small></span>
    </Link>
  );
}
