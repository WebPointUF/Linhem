import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Kontakt" };

export default function Page() {
  return (
    <>
      <PageHero title="Kontakt" intro="Vill du ha en offert eller boka en konsultation? Hör av dig eller kom förbi butiken." />
      <section className="bg-taupe pb-16 text-cream md:pb-24">
        <div className="mx-auto grid max-w-4xl gap-12 px-5 text-center md:grid-cols-2 md:px-10">
          <div>
            <h2 className="text-3xl">Butiken</h2>
            <address className="mt-4 not-italic text-lg leading-relaxed">{site.address}</address>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block underline underline-offset-4">Instagram</a>
            {/* TODO: lägg till e-post och telefonnummer här när de finns */}
          </div>
          <div>
            <h2 className="text-3xl">Öppettider</h2>
            <dl className="mt-4 space-y-1 text-lg">
              {site.hours.map((h) => (
                <div key={h.days}><dt className="sr-only">{h.days}</dt><dd>{h.days}: {h.time}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
