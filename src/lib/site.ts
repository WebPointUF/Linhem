// Central konfiguration. Ändra här så uppdateras hela sajten.
export const site = {
  name: "LinHem",
  address: "S:t Larsgatan 23, Linköping",
  // TODO: byt till företagets riktiga Instagram-konto
  instagram: "https://www.instagram.com/",
  hours: [
    { days: "Tisdag - Fredag", time: "11.00 - 18.00" },
    { days: "Lördag", time: "11.00 - 15.00" },
  ],
};

export const nav = [
  { href: "/kransbindning", label: "Kransbindning" },
  { href: "/", label: "Hem" },
  { href: "/tjanster", label: "Tjänster" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/lagerutforsaljning", label: "Lagerutförsäljning" },
];

// Bildfiler: ersätt filerna i public/images/ med egna (samma filnamn).
export const images = {
  hero: "/images/hero.jpg",
  omOss: "/images/om-oss.jpg",
  konsultation: "/images/tjanst-konsultation.jpg",
  styling: "/images/tjanst-styling.jpg",
  fullmoblering: "/images/tjanst-fullmoblering.jpg",
  kransbindning: "/images/kransbindning.jpg",
};

export const services = [
  {
    id: "konsultation",
    title: "Konsultation",
    image: images.konsultation,
    alt: "Textilier, tvål och korgar i en låda",
    text: "En konsultation kan ha olika syften, allt beroende på vad du som kund vill ha hjälp med. Det kan vara ett möte där du som kund vill ha hjälp att få en röd tråd för ditt hem eller i uppstart av renovering. Vi går igenom ett eller flera rum och du får konkreta tips, smarta lösningar och ny inspiration att jobba vidare från. Det kan också vara inför en försäljning där du själv har tänkt att göra jobbet men vill ha konkreta tips att jobba vidare från.",
  },
  {
    id: "kompletterande-styling",
    title: "Kompletterande styling",
    image: images.styling,
    alt: "Rum med matbord, stol och taklampa",
    text: "I detta alternativ på homestyling utgår vi från de möbler som redan finns i bostaden. Vi kompletterar med enstaka möbler och jobbar mer med textilier, mattor, belysning, tavlor, blommor och dekorativa detaljer för att lyfta bostaden vid försäljning. Priset varierar beroende på projektets omfattning, kontakta oss gärna för offert!",
  },
  {
    id: "fullmoblering",
    title: "Fullmöblering",
    image: images.fullmoblering,
    alt: "Fullmöblerat vardagsrum med soffa och soffbord",
    text: "Vi inreder hela bostaden med möbler, textilier, mattor, belysning, tavlor, blommor och dekorativa inredningsdetaljer och visar bostaden från sin bästa sida inför din försäljning. Priset varierar beroende på projektets omfattning, kontakta oss gärna för offert!",
  },
];

// Logotyper ligger i public/images/brands/. Byt filen (eller filändelsen här).
export const brands = [
  { name: "FERM LIVING", logo: "/images/brands/ferm-living.svg" },
  { name: "NEW WORKS.", logo: "/images/brands/new-works.svg" },
  { name: "VISUAL COMFORT & CO.", logo: "/images/brands/visual-comfort.svg" },
  { name: "TELL ME MORE", logo: "/images/brands/tell-me-more.svg" },
  { name: "COSTA NOVA PORTUGAL", logo: "/images/brands/costa-nova.svg" },
  { name: "tine k home", logo: "/images/brands/tine-k-home.svg" },
];

// Portfolio-karusellen. Bilderna ligger i public/images/portfolio/ (kvadratiska bilder passar bäst).
// Lägg till eller byt ut bilder här; 8–17 stycken ger en fin ring.
export const portfolio = [
  { src: "/images/portfolio/portfolio-1.jpg", alt: "Vardagsrum med linnesoffa, runt soffbord och svart taklampa" },
  { src: "/images/portfolio/portfolio-2.jpg", alt: "Hall med vit arbetsplats, brun stol och utsikt genom dörröppning" },
  { src: "/images/portfolio/portfolio-3.jpg", alt: "Grått kök med diskbänk, fönster och buketter" },
  { src: "/images/portfolio/portfolio-4.jpg", alt: "Matsal med vit matgrupp, kristallkrona och skjutdörrar" },
  { src: "/images/portfolio/portfolio-5.jpg", alt: "Arbetsplats vid fönster med brun designstol och grön växt" },
  { src: "/images/portfolio/portfolio-6.jpg", alt: "Vardagsrum med rund spegel, träskåp, ljus soffa och svart taklampa" },
  { src: "/images/portfolio/portfolio-7.jpg", alt: "Soffgrupp under en stor svart taklampa med kvistar i vas på soffbordet" },
  { src: "/images/portfolio/portfolio-8.jpg", alt: "Bouclésoffa med runt svart bord, buketter och växt på träpelare" },
  { src: "/images/portfolio/portfolio-9.jpg", alt: "Matsal med bord och bänkar i trä, fårskinn och vit taklampa" },
  { src: "/images/portfolio/portfolio-10.jpg", alt: "Balkonghörn med soffa, gröna kuddar, filt och murgröna" },
];
