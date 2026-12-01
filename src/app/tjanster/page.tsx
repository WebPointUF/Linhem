import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Services from "@/components/Services";

export const metadata: Metadata = { title: "Tjänster" };

export default function Page() {
  return (
    <>
      <PageHero title="Tjänster" intro="Hjälp med inredning och homestyling, från ett första samtal till ett fullt inrett hem." />
      <Services heading={false} />
    </>
  );
}
