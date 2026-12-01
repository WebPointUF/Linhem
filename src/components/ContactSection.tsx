import ContactForm from "./ContactForm";
import { site } from "@/lib/site";

/**
 * Kontaktavsnitt med rubrik, kort text och formulär.
 * `asPage` = egen sida (h1, med adress och öppettider). Annars ligger det längst ned på startsidan
 * (h2, utan adress/öppettider eftersom de redan står i sektionen ovanför).
 */
export default function ContactSection({ asPage = false }: { asPage?: boolean }) {
  const Heading = asPage ? "h1" : "h2";
  return (
    <section id="kontakt" aria-labelledby="kontakt-rubrik" className="bg-taupe text-cream">
      <div className={`mx-auto max-w-7xl px-5 md:px-10 ${asPage ? "" : "pb-16 md:pb-24"}`}>
        <div className={`grid gap-12 lg:grid-cols-2 lg:gap-24 ${asPage ? "py-16 md:py-24" : "border-t border-cream/30 pt-14 md:pt-20"}`}>
          <div>
            <Heading id="kontakt-rubrik" className="text-5xl md:text-7xl">Kontakta oss:</Heading>
            <p className="mt-8 max-w-[34ch] text-[1.05rem] leading-[1.8]">
              Är du intresserad av några av våra tjänster? Fyll i dina uppgifter så återkommer vi inom kort!
            </p>

            {asPage && (
              <div className="mt-12 space-y-6 text-[1.05rem] leading-relaxed">
                <div>
                  <h2 className="font-serif text-2xl">Butiken</h2>
                  <address className="mt-2 not-italic">{site.address}</address>
                  {/* TODO: lägg till e-post och telefonnummer här när de finns */}
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block underline underline-offset-4">Instagram</a>
                </div>
                <div>
                  <h2 className="font-serif text-2xl">Öppettider</h2>
                  <dl className="mt-2">
                    {site.hours.map((h) => (
                      <div key={h.days}><dt className="sr-only">{h.days}</dt><dd>{h.days}: {h.time}</dd></div>
                    ))}
                  </dl>
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
