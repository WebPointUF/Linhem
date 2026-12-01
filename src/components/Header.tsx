"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M5 8h14l-1.2 11H6.2L5 8Z" strokeLinejoin="round" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" strokeLinecap="round" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const link = (href: string) =>
    `relative py-1 text-[0.95rem] tracking-wide underline-offset-[10px] decoration-1 transition-colors hover:text-espresso/70 ${
      pathname === href ? "underline" : ""
    }`;

  return (
    <header className="sticky top-0 z-40 bg-linen">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-10">
        <Link href="/" className="font-serif text-[1.75rem] font-medium tracking-[0.28em] md:text-3xl" aria-label="LinHem, startsidan">
          LINHEM
        </Link>

        <nav aria-label="Huvudmeny" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={link(n.href)} aria-current={pathname === n.href ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
          <Link href="/cart" className="ml-2 text-espresso/80 hover:text-espresso" aria-label="Kundvagn">
            <CartIcon />
          </Link>
        </nav>

        <div className="flex items-center gap-4 lg:hidden">
          <Link href="/cart" aria-label="Kundvagn"><CartIcon /></Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobilmeny"
            aria-label={open ? "Stäng meny" : "Öppna meny"}
            className="-mr-2 flex h-11 w-11 items-center justify-center"
          >
            <span className="relative block h-3.5 w-6">
              <span className={`absolute left-0 h-px w-6 bg-espresso transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-px w-6 bg-espresso transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-px w-6 bg-espresso transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobilmeny" aria-label="Mobilmeny" className="fixed inset-x-0 top-20 bottom-0 overflow-y-auto bg-linen px-5 pb-10 pt-6 lg:hidden">
          <ul className="flex flex-col">
            {nav.map((n) => (
              <li key={n.href} className="border-b border-espresso/10">
                <Link
                  href={n.href}
                  aria-current={pathname === n.href ? "page" : undefined}
                  className={`block py-4 font-serif text-3xl ${pathname === n.href ? "underline decoration-1 underline-offset-8" : ""}`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
