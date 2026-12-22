import Image from "next/image";

export function Photo({ img, className = "", sizes = "(max-width: 800px) 100vw, 50vw", priority = false }: {
  img: { src: string; alt: string }; className?: string; sizes?: string; priority?: boolean;
}) {
  return (
    <div className={`photo ${className}`}>
      <Image src={img.src} alt={img.alt} fill sizes={sizes} preload={priority} />
    </div>
  );
}
