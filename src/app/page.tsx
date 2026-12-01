import Photo from "@/components/Photo";
import LiveHero from "@/components/LiveHero";
import Services from "@/components/Services";
import HoursAndBrands from "@/components/HoursAndBrands";
import ContactSection from "@/components/ContactSection";
import { images } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* HERO – ersätt public/images/hero.jpg. Rekommenderat 2400×1400 px, motivet nära mitten. */}
      <section aria-label="LinHem" className="relative h-[60vh] w-full md:h-[85vh]">
        <h1 className="sr-only">LinHem – inredning och homestyling i Linköping</h1>
        <LiveHero src={images.hero} alt="LinHems skyltfönster med lampa, ljuslykta och kuddar" focus="object-[50%_52%]" />
      </section>

      <section id="om-oss" aria-labelledby="om-oss-rubrik" className="bg-taupe text-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-10 md:py-24">
          {/* ersätt public/images/om-oss.jpg (stående, 4:5) */}
          <Photo src={images.omOss} alt="Vita hortensior i en mörk vas på ett träbord i solljus" ratio="aspect-[4/5]" sizes="(min-width: 768px) 50vw, 100vw" focus="object-[50%_45%]" className="rounded-xl" />
          <div className="max-w-[56ch]">
            <h2 id="om-oss-rubrik" className="text-5xl md:text-7xl">Om oss!</h2>
            <div className="mt-8 space-y-5 text-[1.05rem] leading-[1.8]">
              <p className="font-serif text-2xl">Välkommen till LinHem!</p>
              <p>I vår butik på S:t Larsgatan 23 i Linköping har vi noggrant handplockat inredning, allt för att hjälpa dig hitta det finaste till ditt hem.</p>
              <p>Vi är specialiserade på inredningsuppdrag samt homestyling och hjälper dig att visa ditt hem från sin allra bästa sida.</p>
              <p>Med känsla för detaljer, färg och möblering skapar vi miljöer som får dig att känna dig hemma redan vid första intrycket.</p>
              <p>LinHem är baserat i Linköping och grundades av Karin Karlsson, som med sin bakgrund från mäkleri och flertalet år som inredare har kunskap om hur man skapar ett vackert hem.</p>
              <p>Vår vision är att varje bostad ska visas från sin bästa sida, oavsett storlek eller stil. Vårt mål är att göra processen så enkel och resultatet fantastiskt för dig som kund!</p>
            </div>
          </div>
        </div>
      </section>

      <Services />
      <HoursAndBrands />
      <ContactSection />
    </>
  );
}
