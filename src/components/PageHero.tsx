export default function PageHero({ title, intro }: { title: string; intro?: string }) {
  return (
    <section className="bg-taupe text-cream">
      <div className="mx-auto max-w-4xl px-5 py-16 text-center md:px-10 md:py-24">
        <h1 className="text-5xl md:text-7xl">{title}</h1>
        {intro && <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed">{intro}</p>}
      </div>
    </section>
  );
}
