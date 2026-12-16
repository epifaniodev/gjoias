import { ArrowRight, Gift, Sparkles } from "lucide-react";

import { heroImageUrl } from "@/data/products";

interface HeroProps {
  onShop: () => void;
  onKits: () => void;
}

export function Hero({ onShop, onKits }: HeroProps) {
  return (
    <section
      className="relative isolate min-h-[610px] overflow-hidden bg-brand-black text-cream"
      aria-labelledby="hero-title"
    >
      <img
        src={heroImageUrl}
        alt="Papai Noel segurando uma seleção de cordões dourados GJoias em um trenó"
        fetchPriority="high"
        width={1440}
        height={1920}
        className="hero-image absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-[43%_34%] md:w-[68%] lg:w-[64%]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-brand-black via-brand-black/85 to-brand-black/15 md:via-brand-black/70" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-brand-black/65 via-transparent to-brand-black/20" />

      <div className="mx-auto flex min-h-[610px] max-w-[1440px] items-center px-6 py-16 sm:px-10 lg:px-16">
        <div className="hero-copy max-w-2xl">
          <div className="mb-6 flex items-center gap-3 text-xs font-bold tracking-[0.32em] text-gold uppercase sm:text-sm">
            <Gift className="size-5" aria-hidden="true" />
            <span>Natal GJoias</span>
            <span className="h-px w-12 bg-gold" aria-hidden="true" />
          </div>

          <h1
            id="hero-title"
            className="font-display text-[clamp(4rem,7.5vw,7.25rem)] leading-[0.84] font-black tracking-[-0.035em] uppercase"
          >
            <span className="block text-cream italic">O presente</span>
            <span className="block text-gold italic">que fica</span>
            <span className="block text-cream italic">para sempre</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-relaxed text-cream/80 sm:text-lg">
            Neste Natal, surpreenda quem você ama com uma peça que une estilo, significado e um
            brilho impossível de esquecer.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onShop}
              className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-md bg-gold px-7 py-4 text-sm font-extrabold text-brand-black shadow-[0_12px_35px_color-mix(in_oklab,var(--gold)_25%,transparent)] transition-all outline-hidden hover:-translate-y-0.5 hover:bg-gold-light focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-brand-black"
            >
              Encontrar o presente
              <ArrowRight
                className="size-5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={onKits}
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-md border border-cream/30 bg-cream/5 px-7 py-4 text-sm font-bold text-cream backdrop-blur-xs transition-colors outline-hidden hover:border-gold hover:bg-cream/10 hover:text-gold focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Sparkles className="size-4" aria-hidden="true" />
              Ver kits de Natal
            </button>
          </div>
        </div>
      </div>

      <div className="absolute right-6 bottom-6 hidden items-center gap-2 rounded-full border border-cream/20 bg-brand-black/55 px-4 py-2 text-xs font-semibold text-cream/85 backdrop-blur-md md:flex lg:right-12">
        <Sparkles className="size-4 text-gold" aria-hidden="true" />
        Presentes com significado
      </div>
    </section>
  );
}
