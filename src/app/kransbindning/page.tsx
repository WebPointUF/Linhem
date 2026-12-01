import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import { images, site } from "@/lib/site";

export const metadata: Metadata = { title: "Kransbindning" };

export default function Page() {
  return (
    <>
      <PageHero title="Kransbindning" />
      <section className="bg-taupe pb-16 text-cream md:pb-24">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 md:grid-cols-2 md:gap-14 md:px-10">
          {/* ersätt public/images/kransbindning.jpg */}
          <Photo src={images.kransbindning} alt="Handbunden krans" ratio="aspect-[4/5]" sizes="(min-width: 768px) 45vw, 100vw" className="rounded-xl" />
          <div className="space-y-5 text-[1.05rem] leading-[1.8]">
            {/* TODO: ersätt med riktig text om kransbindning, datum och priser */}
            <p>Här berättar vi om kransbindning hos LinHem: när det är dags, vad som ingår och hur du anmäler dig.</p>
            <p>Hör av dig eller kom förbi oss på {site.address} så berättar vi mer.</p>
          </div>
        </div>
      </section>
    </>
  );
}
