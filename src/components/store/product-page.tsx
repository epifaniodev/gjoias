import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Heart,
  ShoppingCart,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  CreditCard,
  Package,
} from "lucide-react";
import { products, type Product } from "@/data/products";
import { formatPrice } from "@/lib/cart";
import { useStore } from "./store-context";
import { ProductCard } from "./product-card";

export function ProductPage({ product }: { product: Product }) {
  const store = useStore();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  return (
    <>
      <p className="replica-breadcrumb">
        <Link to="/">Início</Link> ›{" "}
        <Link to="/categoria/$categoria" params={{ categoria: product.category }}>
          {product.category}
        </Link>{" "}
        › {product.name}
      </p>
      <section className="product-detail-layout">
        <div className="detail-gallery">
          <span className="detail-photo-label">{product.category}</span>
          <img
            src={product.image}
            alt={product.alt}
            width={product.width}
            height={product.height}
            fetchPriority="high"
          />
        </div>
        <div className="detail-copy">
          <p className="detail-category">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="text-muted-foreground">{product.detail}</p>
          <div className="detail-price-block">
            <p className="detail-price">{formatPrice(product.price)}</p>
            <span>Preço demonstrativo</span>
          </div>
          <p className="detail-description">
            Uma seleção GJoias para presentear com estilo, significado e brilho. Confira as peças na
            imagem do produto.
          </p>
          <p className="detail-quantity-label">Escolha a quantidade</p>
          <div className="detail-buy">
            <div className="quantity-control">
              <button
                aria-label="Diminuir quantidade"
                disabled={quantity === 1}
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus size={16} />
              </button>
              <span>{quantity}</span>
              <button aria-label="Aumentar quantidade" onClick={() => setQuantity(quantity + 1)}>
                <Plus size={16} />
              </button>
            </div>
            <button
              className="replica-gold-button"
              onClick={() => {
                for (let i = 0; i < quantity; i++) store.addProduct(product);
                setAdded(true);
              }}
            >
              <ShoppingCart size={18} />
              Adicionar ao carrinho
            </button>
            <button
              className="detail-heart"
              aria-label="Favoritar produto"
              aria-pressed={store.favorites.includes(product.id)}
              onClick={() => store.toggleFavorite(product.id)}
            >
              <Heart
                className={store.favorites.includes(product.id) ? "fill-gold text-gold" : ""}
              />
            </button>
          </div>
          {added ? (
            <p role="status" className="detail-added">
              Adicionado ao carrinho.{" "}
              <Link to="/carrinho" className="text-gold-dark underline">
                Ver carrinho
              </Link>
            </p>
          ) : null}
          <details className="detail-info" open>
            <summary>Sobre este produto</summary>
            <p>
              {product.detail}. A foto mostra a seleção enviada pela GJoias. Para esta demonstração,
              o nome e o preço são fictícios.
            </p>
          </details>
          <details className="detail-info">
            <summary>Entrega e compra demonstrativa</summary>
            <p>
              O frete será calculado posteriormente. A finalização atual não envia pedidos nem
              realiza cobranças.
            </p>
          </details>
        </div>
      </section>
      <div className="replica-benefits">
        {[
          [Truck, "Enviamos para", "todo o Brasil"],
          [ShieldCheck, "Compra segura", "e garantida"],
          [CreditCard, "Pagamento facilitado", "consulte condições"],
          [Package, "Atacado", "para revendedores"],
        ].map(([Icon, title, description]) =>
          typeof Icon !== "string" && Icon ? (
            <div key={String(title)}>
              <Icon size={28} />
              <p>
                <strong>{String(title)}</strong>
                <br />
                {String(description)}
              </p>
            </div>
          ) : null,
        )}
      </div>
      <section className="related-products">
        <h2>Produtos Relacionados</h2>
        <div className="replica-product-grid">
          {products
            .filter((p) => p.id !== product.id)
            .slice(0, 4)
            .map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                favorite={store.favorites.includes(p.id)}
                onToggleFavorite={store.toggleFavorite}
                onAdd={store.addProduct}
              />
            ))}
        </div>
      </section>
    </>
  );
}
