# LinHem

Webbplats för LinHem (inredning och homestyling, S:t Larsgatan 23, Linköping).
Next.js 15 (App Router) + Tailwind CSS 4. Mobile-first.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Där du ändrar saker

- `src/lib/site.ts` – adress, öppettider, meny, tjänstetexter, varumärken och sökvägar till bilder.
- `src/app/*/page.tsx` – sidorna. Platshållartexter är markerade med `TODO`.
- Instagram-länken i `site.ts` är en platshållare (`TODO`).

## Bilder att ersätta (`public/images/`)

Ersätt filerna och behåll filnamnen. Alla bilder beskärs med `object-cover`, så håll motivet nära mitten.
Platshållarna är genererade med `python3 scripts/make-placeholders.py`.

| Fil | Används till | Format | Rekommenderad storlek |
|---|---|---|---|
| `hero.jpg` | Startsidans toppbild | liggande | 2400×1400 px |
| `om-oss.jpg` | "Om oss!" | stående 4:5 | 1200×1500 px |
| `tjanst-konsultation.jpg` | Tjänstekort 1 | stående 3:4 | 1200×1600 px |
| `tjanst-styling.jpg` | Tjänstekort 2 | stående 3:4 | 1200×1600 px |
| `tjanst-fullmoblering.jpg` | Tjänstekort 3 | stående 3:4 | 1200×1600 px |
| `kransbindning.jpg` | Sidan Kransbindning | stående 4:5 | 1200×1500 px |
| `portfolio/portfolio-1.jpg` … `-5.jpg` | Portfolio-karusellen (lista i `site.ts`) | kvadratisk 1:1 | 1000×1000 px |
| `brands/*.svg` | Varumärkeslogotyper | SVG (eller PNG) | ca 320×90 px, mörk/monokrom |

Använd JPG (kvalitet ca 80–85) eller WebP. Next.js gör AVIF/WebP och rätt storlek per skärm automatiskt.
Byter du filändelse, ändra sökvägen i `src/lib/site.ts`.
Behöver motivet ett annat fokus, skicka `focus="object-top"` (eller liknande) till `<Photo>`.
