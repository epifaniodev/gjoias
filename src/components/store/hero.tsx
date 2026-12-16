import { ChevronRight } from "lucide-react";

import { heroImageUrl } from "@/data/products";

interface HeroProps {
  onShop: () => void;
}

export function Hero({ onShop }: HeroProps) {
  return (
    <section
      className="store-hero relative isolate overflow-hidden bg-brand-black text-cream"
      aria-labelledby="hero-title"
    >
      <img
        src={heroImageUrl}
        alt="Papai Noel segurando uma seleção de cordões dourados GJoias em um trenó"
        fetchPriority="high"
        width={1440}
        height={1920}
        className="hero-image absolute inset-y-0 right-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 hero-shade bg-linear-to-r from-brand-black via-brand-black/70 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-brand-black/25 via-transparent to-transparent" />

      <div className="hero-inner store-container flex h-full items-center">
        <div className="hero-copy">
          <div className="hero-eyebrow flex items-center gap-3 font-bold tracking-[0.42em] text-cream uppercase">
            <span>Natal GJoias</span>
            <span className="h-px w-12 bg-gold" aria-hidden="true" />
          </div>

          <h1 id="hero-title" className="hero-title font-display font-extrabold uppercase italic">
            <span className="block text-cream">O presente que</span>
            <span className="block text-gold">fica para sempre</span>
          </h1>

          <p className="hero-description text-cream">
            Neste Natal, surpreenda com estilo, significado e brilho.
          </p>

          <button
            type="button"
            onClick={onShop}
            className="hero-cta gold-button inline-flex items-center justify-center gap-4 rounded-md font-extrabold text-brand-black outline-hidden focus-visible:ring-2 focus-visible:ring-cream"
          >
            Encontrar o presente
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="hero-position" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </section>
  );
}
