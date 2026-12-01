import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import { images } from "@/lib/site";

export const metadata: Metadata = { title: "Portfolio" };

export default function Page() {
  return (
    <>
      <PageHero title="Portfolio" intro="Ett urval av bostäder vi har inrett och stylat." />
      <section className="bg-taupe pb-16 text-cream md:pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          {/* ersätt public/images/portfolio-1.jpg … (lägg gärna till fler i site.ts) */}
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {images.portfolio.map((src, i) => (
              <li key={src}>
                <Photo src={src} alt={`Inrett bostad ${i + 1}`} ratio="aspect-[4/5]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="rounded-xl" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
