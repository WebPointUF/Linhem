import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Kontakt" };

export default function Page() {
  return (
    <section className="bg-taupe text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-2 lg:gap-24">
        <div>
          <h1 className="text-5xl md:text-7xl">Kontakta oss:</h1>
          <p className="mt-8 max-w-[34ch] text-[1.05rem] leading-[1.8]">
            Är du intresserad av några av våra tjänster? Fyll i dina uppgifter så återkommer vi inom kort!
          </p>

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
        </div>

        <div className="relative">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
