"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Item = { src: string; alt: string };

/**
 * 3D-karusell: bilderna står på en ring och ligger still. Man bläddrar med pilknapparna,
 * tangentbordets vänster/höger, genom att svepa, eller genom att klicka på en bild bredvid.
 * "Nästa" snurrar ringen medurs (sett uppifrån): främsta bilden går åt vänster och bakom de andra.
 * Utseendet finns i globals.css (.p3d-*). Antal bilder styrs av `items`.
 */
export default function PortfolioRing({ items }: { items: Item[] }) {
  const n = items.length;
  // `step` räknar uppåt/nedåt utan att gå runt, så ringen alltid fortsätter åt samma håll.
  const [step, setStep] = useState(0);
  const active = ((step % n) + n) % n;
  const drag = useRef<{ x: number; id: number } | null>(null);

  const go = (d: number) => setStep((s) => s + d);
  const jumpTo = (i: number) => {
    let d = (((i - step) % n) + n) % n;
    if (d > n / 2) d -= n;
    setStep((s) => s + d);
  };

  return (
    <div className="mx-auto w-full">
      <div
        className="p3d-stage"
        style={{ ["--n" as string]: n, ["--step" as string]: step }}
        role="group"
        aria-roledescription="karusell"
        aria-label="Portfolio"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
        }}
        onPointerDown={(e) => { drag.current = { x: e.clientX, id: e.pointerId }; }}
        onPointerUp={(e) => {
          const d = drag.current; drag.current = null;
          if (!d || d.id !== e.pointerId) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
        }}
        onPointerCancel={() => { drag.current = null; }}
      >
        <div className="p3d-ring">
          {items.map((it, i) => {
            // Avstånd från framsidan i antal steg → vinkel → skuggning (mörkast längst bak)
            const d = (((i - step) % n) + n) % n;
            const depth = (1 - Math.cos((2 * Math.PI * d) / n)) / 2;
            return (
              <figure
                key={it.src}
                className={`p3d-card ${i === active ? "" : "p3d-card--side"}`}
                style={{ ["--i" as string]: i }}
                onClick={() => i !== active && jumpTo(i)}
              >
                <Image src={it.src} alt={it.alt} fill sizes="(min-width: 768px) 300px, 62vw" className="object-cover object-center" draggable={false} />
                <span className="p3d-shade" aria-hidden="true" style={{ opacity: depth * 0.72 }} />
              </figure>
            );
          })}
        </div>

        <button type="button" className="p3d-arrow p3d-arrow--prev" onClick={() => go(-1)} aria-label="Föregående bild">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M15 5 8 12l7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button type="button" className="p3d-arrow p3d-arrow--next" onClick={() => go(1)} aria-label="Nästa bild">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>

      <p className="mt-2 text-center text-base tabular-nums" aria-live="polite">
        Bild {active + 1} av {n}
      </p>
    </div>
  );
}
