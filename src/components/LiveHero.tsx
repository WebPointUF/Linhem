import Image from "next/image";

/**
 * Hero med "levande" stillbild, helt utan JS:
 *  1. Ken Burns: mycket långsam in- och utzoomning (1.03 → 1.08 över 24 s, fram och tillbaka).
 *  2. Ljusspel: varma solstrålar och ett mjukt ljussken som skiftar i opacitet i olika takt.
 * Animationerna ligger i globals.css (.live-hero-*) och stängs av vid prefers-reduced-motion.
 * Bilden skalas alltid upp minst 3 % så att kanterna aldrig syns. Fyller förälderns höjd.
 */
export default function LiveHero({
  src, alt, focus = "object-center", className = "",
}: { src: string; alt: string; focus?: string; className?: string }) {
  return (
    <div className={`live-hero relative h-full w-full overflow-hidden bg-espresso/20 ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className={`live-hero-img object-cover ${focus}`}
      />
      <div aria-hidden="true" className="live-hero-glow" />
      <div aria-hidden="true" className="live-hero-rays" />
      <div aria-hidden="true" className="live-hero-rays live-hero-rays--b" />
    </div>
  );
}
