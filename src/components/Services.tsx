import Photo from "./Photo";
import { services } from "@/lib/site";

export default function Services({ heading = true }: { heading?: boolean }) {
  return (
    <section id="tjanster" aria-labelledby={heading ? "tjanster-rubrik" : undefined} className="bg-taupe text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
        {heading && (
          <h2 id="tjanster-rubrik" className="text-center text-4xl md:text-6xl">Våra tjänster</h2>
        )}
        <div className={`grid gap-14 md:grid-cols-3 md:gap-10 ${heading ? "mt-12 md:mt-16" : ""}`}>
          {services.map((s) => (
            <article key={s.id} id={s.id} className="flex flex-col items-center text-center">
              <Photo
                src={s.image}
                alt={s.alt}
                ratio="aspect-[3/4]"
                sizes="(min-width: 768px) 33vw, 100vw"
                className="rounded-xl"
              />
              <h3 className="mt-8 text-3xl underline decoration-1 underline-offset-[10px] md:text-[2rem]">{s.title}</h3>
              <p className="mt-6 max-w-[42ch] text-[1.05rem] leading-[1.75]">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
