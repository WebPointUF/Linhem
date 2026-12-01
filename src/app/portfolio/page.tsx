import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PortfolioRing from "@/components/PortfolioRing";
import { portfolio } from "@/lib/site";

export const metadata: Metadata = { title: "Portfolio" };

export default function Page() {
  return (
    <>
      <PageHero title="Portfolio" intro="Ett urval av bostäder vi har inrett och stylat." />
      <section className="bg-taupe pb-16 text-cream md:pb-24">
        <PortfolioRing items={portfolio} />
      </section>
    </>
  );
}
