import { Heart, ShoppingCart } from "lucide-react";
import { Link } from "@tanstack/react-router";

import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/cart";

interface ProductCardProps {
  product: Product;
  favorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onAdd: (product: Product) => void;
  buyLabel?: string;
}

export function ProductCard({
  product,
  favorite,
  onToggleFavorite,
  onAdd,
  buyLabel,
}: ProductCardProps) {
  return (
    <article
      className={`product-card group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-gold/45 ${buyLabel ? "full-buy-card" : ""}`}
    >
      <div className="product-photo relative overflow-hidden bg-secondary">
        <Link to="/produto/$id" params={{ id: product.id }} aria-label={`Ver ${product.name}`}>
          <img
            src={product.image}
            alt={product.alt}
            width={product.width}
            height={product.height}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
          />
        </Link>
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className="favorite-button absolute grid place-items-center rounded-md bg-card/80 text-brand-black transition-colors outline-hidden hover:bg-card hover:text-christmas focus-visible:ring-2 focus-visible:ring-gold"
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

      <div className="product-info flex flex-1 flex-col">
        <h3 className="product-name font-extrabold text-foreground">
          <Link to="/produto/$id" params={{ id: product.id }}>
            {product.name}
          </Link>
        </h3>
        <p className="product-detail text-muted-foreground">{product.detail}</p>
        <div className="product-price-row mt-auto flex items-center justify-between gap-2">
          <div>
            <p className="product-price font-extrabold tracking-tight text-foreground">
              {formatPrice(product.price)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onAdd(product)}
            className="add-button gold-button grid shrink-0 place-items-center rounded-md text-brand-black transition-colors outline-hidden hover:bg-gold-dark focus-visible:ring-2 focus-visible:ring-gold-dark focus-visible:ring-offset-2"
            aria-label={`Adicionar ${product.name} à sacola`}
          >
            <ShoppingCart className="size-5" strokeWidth={1.8} aria-hidden="true" />
            {buyLabel ? <span>{buyLabel}</span> : null}
          </button>
        </div>
      </div>
    </article>
  );
}
