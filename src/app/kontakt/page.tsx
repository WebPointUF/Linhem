import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = { title: "Kontakt" };

export default function Page() {
  return <ContactSection asPage />;
}
