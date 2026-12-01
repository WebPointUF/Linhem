import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Kundvagn" };

export default function Page() {
  return (
    <>
      <PageHero title="Kundvagn" />
      <section className="bg-taupe pb-16 text-center text-cream md:pb-24">
        <p className="text-lg">Din kundvagn är tom.</p>
        <Link href="/" className="mt-4 inline-block underline underline-offset-4">Till startsidan</Link>
      </section>
    </>
  );
}
