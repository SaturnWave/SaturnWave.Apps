import type { StaticImageData } from "next/image";

/**
 * An image of this site. Plain <img> rather than next/image, which writes an inline style on every picture; the site's
 * Content-Security-Policy forbids those (vercel.json), and the export does not resize images anyway.
 */
export function Picture({ image, alt, className }: { image: StaticImageData; alt: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- see above
  return <img src={image.src} width={image.width} height={image.height} alt={alt} className={className} loading="lazy" />;
}
