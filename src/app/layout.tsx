import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "LinHem – Inredning och homestyling i Linköping", template: "%s | LinHem" },
  description:
    "LinHem är en inredningsbutik och homestyling-studio på S:t Larsgatan 23 i Linköping. Konsultation, kompletterande styling och fullmöblering.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#F4F1EC" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <body className="flex min-h-screen flex-col">
        <a href="#innehall" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-espresso focus:px-4 focus:py-2 focus:text-cream">
          Hoppa till innehållet
        </a>
        <Header />
        <main id="innehall" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
