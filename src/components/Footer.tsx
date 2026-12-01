import Link from "next/link";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-linen">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 md:px-10">
        <div>
          <p className="font-serif text-2xl tracking-[0.28em]">LINHEM</p>
          <p className="mt-4 max-w-xs text-sm text-espresso/75">
            Inredning och homestyling i Linköping.
          </p>
        </div>
        <div className="text-sm">
          <h2 className="font-serif text-xl">Hitta hit</h2>
          <address className="mt-3 not-italic leading-relaxed text-espresso/80">
            {site.address}
            <br />
            {site.hours.map((h) => (
              <span key={h.days} className="block">{h.days}: {h.time}</span>
            ))}
          </address>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block underline underline-offset-4">
            Instagram
          </a>
        </div>
        <nav aria-label="Snabblänkar" className="text-sm">
          <h2 className="font-serif text-xl">Sidor</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 md:grid-cols-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-block py-1 text-espresso/80 hover:text-espresso hover:underline underline-offset-4">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="border-t border-espresso/10 px-5 py-5 text-center text-xs text-espresso/60">
        © {new Date().getFullYear()} LinHem
      </p>
    </footer>
  );
}
