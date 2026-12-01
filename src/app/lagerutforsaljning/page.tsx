import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Lagerutförsäljning" };

export default function Page() {
  return (
    <>
      <PageHero title="Lagerutförsäljning" />
      <section className="bg-taupe pb-16 text-cream md:pb-24">
        <div className="mx-auto max-w-2xl px-5 text-center text-lg leading-relaxed md:px-10">
          {/* TODO: ersätt med aktuell information om försäljningen */}
          <p>Information om vår nästa lagerutförsäljning publiceras här. Följ oss på Instagram eller kom förbi butiken för att inte missa den.</p>
        </div>
      </section>
    </>
  );
}
