"use client";
import Image from "next/image";
import { useState } from "react";

export function Gallery({ photos }: { photos: { src: string; alt: string }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="gallery">
      <div className="photo square">
        <Image src={photos[active].src} alt={photos[active].alt} fill sizes="(max-width: 900px) 100vw, 55vw" preload />
      </div>
      <div className="thumbs">
        {photos.map((p, i) => (
          <button key={p.src} type="button" aria-label={p.alt} aria-pressed={i === active} onClick={() => setActive(i)}>
            <Image src={p.src} alt="" fill sizes="120px" />
          </button>
        ))}
      </div>
    </div>
  );
}
