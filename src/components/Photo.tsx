import Image from "next/image";

/**
 * Responsiv bild med fast bildförhållande och object-cover.
 * `ratio` är en Tailwind-klass, t.ex. "aspect-[4/5]". `focus` styr beskärningens fokuspunkt
 * (t.ex. "object-top" om motivet sitter högt i bilden).
 * Bildfilen ersätts i /public/images/ — namnet i src/lib/site.ts.
 */
export default function Photo({
  src, alt, ratio, sizes, focus = "object-center", priority = false, className = "",
}: {
  src: string; alt: string; ratio: string; sizes: string;
  focus?: string; priority?: boolean; className?: string;
}) {
  return (
    <div className={`relative w-full overflow-hidden bg-espresso/10 ${ratio} ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${focus}`} />
    </div>
  );
}
