import { Heart, ShoppingCart } from "lucide-react";

import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/cart";

interface ProductCardProps {
  product: Product;
  favorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onAdd: (product: Product) => void;
}

export function ProductCard({ product, favorite, onToggleFavorite, onAdd }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/45 hover:shadow-xl hover:shadow-brand-black/8">
      <div className="relative aspect-[4/4.35] overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.alt}
          width={product.width}
          height={product.height}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
        />
        <span className="absolute top-3 left-3 rounded-full bg-brand-black/85 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-gold uppercase backdrop-blur-xs">
          Presente de Natal
        </span>
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-card/90 text-brand-black shadow-sm backdrop-blur-xs transition-colors outline-hidden hover:bg-card hover:text-christmas focus-visible:ring-2 focus-visible:ring-gold"
          aria-label={
            favorite ? `Remover ${product.name} dos favoritos` : `Favoritar ${product.name}`
          }
          aria-pressed={favorite}
        >
          <Heart
            className={`size-4 ${favorite ? "fill-christmas text-christmas" : ""}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[10px] font-bold tracking-[0.18em] text-gold-dark uppercase">
          {product.category}
        </p>
        <h3 className="mt-1.5 text-sm leading-snug font-extrabold text-foreground sm:text-base">
          {product.name}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{product.detail}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <span className="block text-[10px] font-semibold text-muted-foreground uppercase">
              Por
            </span>
            <p className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
              {formatPrice(product.price)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onAdd(product)}
            className="grid size-11 shrink-0 place-items-center rounded-md bg-gold text-brand-black transition-all outline-hidden hover:bg-gold-dark hover:text-cream focus-visible:ring-2 focus-visible:ring-gold-dark focus-visible:ring-offset-2"
            aria-label={`Adicionar ${product.name} à sacola`}
          >
            <ShoppingCart className="size-5" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
