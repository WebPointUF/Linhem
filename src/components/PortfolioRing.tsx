import Image from "next/image";

type Item = { src: string; alt: string };

/**
 * 3D-karusell i ren CSS: bilderna står på en ring som roterar medurs (sett uppifrån).
 * Bilderna passerar framför och bakom varandra och tonas ned när de är på väg bakåt.
 * Hovra eller fokusera för att pausa. Vid prefers-reduced-motion visas ett vanligt rutnät i stället.
 * All styling finns i globals.css (.p3d-*). Antal bilder styrs av `items`.
 */
export default function PortfolioRing({ items }: { items: Item[] }) {
  const n = items.length;
  return (
    <>
      <div
        className="p3d-stage"
        style={{ ["--n" as string]: n }}
        role="group"
        aria-roledescription="karusell"
        aria-label="Portfolio"
      >
        <div className="p3d-ring">
          {items.map((it, i) => (
            <figure
              key={it.src}
              className="p3d-card"
              style={{ ["--i" as string]: i }}
            >
              <Image src={it.src} alt={it.alt} fill sizes="(min-width: 768px) 320px, 62vw" className="object-cover object-center" />
              <span className="p3d-shade" aria-hidden="true" />
            </figure>
          ))}
        </div>
      </div>

      {/* Reservläge för reducerad rörelse */}
      <ul className="p3d-grid mx-auto w-full max-w-7xl px-5 md:px-10">
        {items.map((it) => (
          <li key={it.src} className="relative aspect-[4/5] overflow-hidden rounded-xl">
            <Image src={it.src} alt={it.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover object-center" />
          </li>
        ))}
      </ul>
    </>
  );
}
