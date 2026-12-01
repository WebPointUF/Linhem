import Image from "next/image";
import { brands, site } from "@/lib/site";

export default function HoursAndBrands() {
  return (
    <section className="bg-taupe text-cream">
      <div className="mx-auto max-w-5xl px-5 pb-14 pt-4 text-center md:px-10 md:pb-20">
        <div className="border-t border-cream/30 pt-14 md:pt-20">
          <h2 className="text-4xl md:text-6xl">Öppettider</h2>
          <p className="mt-6 text-lg">Välkommen till oss på {site.address}</p>
          <dl className="mt-4 space-y-1 text-lg">
            {site.hours.map((h) => (
              <div key={h.days}>
                <dt className="sr-only">{h.days}</dt>
                <dd>{h.days}: {h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-16 md:mt-24">
          <h2 className="text-4xl md:text-6xl">Våra varumärken</h2>
          <ul className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-x-4 gap-y-8 md:mt-14 md:grid-cols-3 md:gap-y-10">
            {brands.map((b) => (
              <li key={b.name} className="flex items-center justify-center">
                {/* Ersätt logotypen i public/images/brands/ (se site.ts) */}
                <Image src={b.logo} alt={b.name} width={320} height={90} className="h-auto w-full max-w-[200px]" unoptimized />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
