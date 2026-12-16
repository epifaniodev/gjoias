import { Heart } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { products } from "@/data/products";
import { favoriteProducts } from "@/lib/catalog";
import { useStore } from "./store-context";
import { PageShell } from "./page-shell";
import { ProductCard } from "./product-card";
export function FavoritesPage() {
  const store = useStore();
  const list = favoriteProducts(products, store.favorites);
  return (
    <PageShell>
      <div className="page-heading">
        <Heart className="text-gold" size={42} />
        <div>
          <h1>Meus Favoritos</h1>
          <p>Seus produtos salvos para comprar depois.</p>
        </div>
        <span>{list.length} itens favoritados</span>
      </div>
      {list.length ? (
        <div className="replica-product-grid favorites-grid">
          {list.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              favorite
              onToggleFavorite={store.toggleFavorite}
              onAdd={store.addProduct}
              buyLabel="Adicionar ao carrinho"
            />
          ))}
        </div>
      ) : (
        <div className="replica-empty">
          <Heart size={52} className="text-gold" />
          <h2>Nenhum favorito ainda</h2>
          <p>Salve seus produtos preferidos para encontrá-los facilmente depois.</p>
          <Link to="/catalogo" className="replica-gold-button">
            Explorar produtos
          </Link>
        </div>
      )}
    </PageShell>
  );
}
