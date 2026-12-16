import { useEffect, useMemo, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  ChevronRight,
  CreditCard,
  Package,
  Pause,
  Play,
  SearchX,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";

import { CartDrawer } from "@/components/store/cart-drawer";
import { Header } from "@/components/store/header";
import { Hero } from "@/components/store/hero";
import { ProductCard } from "@/components/store/product-card";
import {
  categoryCards,
  categoryFilters,
  logoImageUrl,
  products,
  type CategoryFilter,
  type Product,
} from "@/data/products";
import { addToCart, cartItemCount, type CartLine } from "@/lib/cart";
import { favoriteProducts, searchProducts } from "@/lib/catalog";

const benefits = [
  { icon: Truck, title: "Enviamos para", description: "todo o Brasil" },
  { icon: ShieldCheck, title: "Compra segura", description: "e garantida" },
  { icon: CreditCard, title: "Pagamento facilitado", description: "em até 12x" },
  { icon: Package, title: "Atacado", description: "para revendedores" },
];

export function Storefront() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("Todos");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const benefitsRef = useRef<HTMLDivElement>(null);
  const [benefitsPlaying, setBenefitsPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setBenefitsPlaying(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!benefitsPlaying) return;
    let frame = 0;
    let previous = 0;
    let direction = 1;
    let position = benefitsRef.current?.scrollLeft ?? 0;
    function advance(time: number) {
      const strip = benefitsRef.current;
      if (strip && window.matchMedia("(max-width: 767px)").matches) {
        const limit = strip.scrollWidth - strip.clientWidth;
        if (previous && limit > 0) {
          position += direction * Math.min(time - previous, 50) * 0.03;
          if (position >= limit) {
            position = limit;
            direction = -1;
          }
          if (position <= 0) {
            position = 0;
            direction = 1;
          }
          strip.scrollLeft = position;
        }
      }
      previous = time;
      frame = window.requestAnimationFrame(advance);
    }
    frame = window.requestAnimationFrame(advance);
    return () => window.cancelAnimationFrame(frame);
  }, [benefitsPlaying]);

  const visibleProducts = useMemo(
    () => searchProducts(products, query, category),
    [category, query],
  );

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function selectCategory(nextCategory: CategoryFilter) {
    setQuery("");
    setCategory(nextCategory);
    scrollTo("produtos");
  }

  function submitSearch() {
    setCategory("Todos");
    scrollTo("produtos");
  }

  function addProduct(product: Product) {
    setCart((lines) => addToCart(lines, product));
  }

  function toggleFavorite(productId: string) {
    setFavorites((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    );
  }

  return (
    <div id="inicio" className="min-h-screen bg-background text-foreground">
      <Header
        query={query}
        onQueryChange={(value) => {
          setQuery(value);
          setCategory("Todos");
        }}
        onSearchSubmit={submitSearch}
        cartCount={cartItemCount(cart)}
        onCartOpen={() => setCartOpen(true)}
        onFavoritesOpen={() => setFavoritesOpen(true)}
        favoritesCount={favorites.length}
        onCategorySelect={selectCategory}
        onScrollTo={scrollTo}
      />

      <main>
        <Hero onShop={() => selectCategory("Todos")} />

        <section className="store-benefits relative bg-background" aria-label="Vantagens da loja">
          <div
            ref={benefitsRef}
            onTouchStart={() => setBenefitsPlaying(false)}
            className="benefits-inner store-container grid grid-cols-2 md:grid-cols-4"
          >
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className={`benefit flex items-center ${
                  index > 0 ? "md:border-l md:border-border" : ""
                }`}
              >
                <benefit.icon
                  className="benefit-icon shrink-0 text-brand-black"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <h2 className="benefit-title leading-tight font-extrabold text-brand-black">
                    {benefit.title}
                  </h2>
                  <p className="benefit-detail mt-0.5 leading-tight text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setBenefitsPlaying((playing) => !playing)}
            className="benefits-control absolute right-2 bottom-0 flex items-center gap-1 rounded-sm px-2 py-1 text-[10px] text-muted-foreground focus-visible:ring-2 focus-visible:ring-gold md:hidden"
            aria-label={benefitsPlaying ? "Pausar benefícios" : "Reproduzir benefícios"}
          >
            {benefitsPlaying ? (
              <Pause className="size-3" aria-hidden="true" />
            ) : (
              <Play className="size-3" aria-hidden="true" />
            )}
            {benefitsPlaying ? "Pausar" : "Reproduzir"}
          </button>
        </section>

        <section className="category-section store-container" aria-labelledby="categories-title">
          <h2 id="categories-title" className="sr-only">
            Compre por categoria
          </h2>
          <div className="category-grid grid grid-cols-2 md:grid-cols-4">
            {categoryCards.map((card) => (
              <button
                key={card.name}
                type="button"
                onClick={() => selectCategory(card.name)}
                className="category-card group relative isolate overflow-hidden rounded-lg bg-brand-black text-left outline-hidden focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                aria-label={`Ver categoria ${card.name}`}
              >
                <img
                  src={card.image}
                  alt={card.alt}
                  width={960}
                  height={1280}
                  loading="lazy"
                  className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 -z-10 bg-linear-to-t from-brand-black via-brand-black/20 to-transparent" />
                <span className="category-label absolute flex items-center gap-2 font-extrabold text-cream">
                  {card.name}
                  <ChevronRight
                    className="size-4 text-cream transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </button>
            ))}
          </div>
        </section>

        <section
          id="produtos"
          className="products-section store-container scroll-mt-40"
          aria-labelledby="products-title"
        >
          <div className="products-heading flex items-center justify-between gap-3">
            <div>
              <h2 id="products-title" className="products-title font-extrabold tracking-tight">
                Produtos em Destaque
              </h2>
              <span className="heading-rule block bg-gold" aria-hidden="true" />
            </div>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                selectCategory("Todos");
              }}
              className="all-products flex items-center gap-1 rounded-sm font-bold text-foreground outline-hidden transition-colors hover:text-gold-dark focus-visible:ring-2 focus-visible:ring-gold"
            >
              Ver todos os produtos
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="product-grid grid grid-cols-2 md:grid-cols-4">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  favorite={favorites.includes(product.id)}
                  onToggleFavorite={toggleFavorite}
                  onAdd={addProduct}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed border-border bg-cream px-6 py-16 text-center">
              <SearchX className="size-10 text-gold-dark" strokeWidth={1.4} aria-hidden="true" />
              <h3 className="mt-4 text-lg font-extrabold">Nenhum presente encontrado</h3>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                Tente buscar por cordões, relógios ou kits, ou limpe os filtros para ver toda a
                seleção.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("Todos");
                }}
                className="mt-6 rounded-md bg-brand-black px-5 py-3 text-sm font-bold text-cream outline-hidden hover:bg-brand-surface focus-visible:ring-2 focus-visible:ring-gold"
              >
                Limpar busca e filtros
              </button>
            </div>
          )}
          <details className="catalog-filters mt-6 text-xs text-muted-foreground">
            <summary className="w-fit cursor-pointer">Filtrar produtos por categoria</summary>
            <div
              className="mt-3 flex flex-wrap items-center gap-2"
              aria-label="Filtrar produtos por categoria"
            >
              {categoryFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setCategory(filter)}
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition-colors outline-hidden focus-visible:ring-2 focus-visible:ring-gold ${
                    category === filter
                      ? "border-brand-black bg-brand-black text-cream"
                      : "border-border bg-card text-muted-foreground hover:border-gold hover:text-gold-dark"
                  }`}
                  aria-pressed={category === filter}
                >
                  {filter}
                </button>
              ))}
              <span
                className="ml-auto text-xs font-semibold text-muted-foreground"
                aria-live="polite"
              >
                {visibleProducts.length} {visibleProducts.length === 1 ? "produto" : "produtos"}
              </span>
            </div>
          </details>
        </section>

        <section id="atacado" className="scroll-mt-32 bg-brand-black text-cream">
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-6 py-14 sm:px-10 lg:flex-row lg:items-center lg:px-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-gold uppercase">
                <Package className="size-5" aria-hidden="true" />
                Atacado GJoias
              </div>
              <h2 className="mt-3 font-display text-4xl font-extrabold uppercase sm:text-5xl">
                Mais brilho para o seu mostruário
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-cream/70">
                Descubra seleções de cordões, pingentes e kits para compor uma vitrine que chama
                atenção e encanta seus clientes.
              </p>
            </div>
            <button
              type="button"
              onClick={() => selectCategory("Kits")}
              className="group inline-flex shrink-0 items-center gap-3 rounded-md bg-gold px-7 py-4 text-sm font-extrabold text-brand-black transition-colors outline-hidden hover:bg-gold-light focus-visible:ring-2 focus-visible:ring-cream"
            >
              Ver seleção de kits
              <ArrowRight
                className="size-5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-cream/10 bg-brand-black text-cream">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-12 sm:px-10 md:grid-cols-[1fr_auto_auto] lg:px-16">
          <div>
            <img
              src={logoImageUrl}
              alt="GJoias — coroa dourada com gorro de Natal"
              width={640}
              height={640}
              loading="lazy"
              className="w-32 rounded-lg"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              Estilo, significado e brilho para transformar cada presente em uma lembrança especial.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-bold tracking-[0.18em] text-gold uppercase">Categorias</h2>
            <div className="mt-4 flex flex-col items-start gap-3">
              {categoryFilters.slice(1).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => selectCategory(filter)}
                  className="rounded-sm text-sm text-cream/65 outline-hidden transition-colors hover:text-gold focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-xs font-bold tracking-[0.18em] text-gold uppercase">Navegação</h2>
            <div className="mt-4 flex flex-col items-start gap-3">
              <button
                type="button"
                onClick={() => scrollTo("inicio")}
                className="rounded-sm text-sm text-cream/65 outline-hidden transition-colors hover:text-gold focus-visible:ring-2 focus-visible:ring-gold"
              >
                Início
              </button>
              <button
                type="button"
                onClick={() => scrollTo("produtos")}
                className="rounded-sm text-sm text-cream/65 outline-hidden transition-colors hover:text-gold focus-visible:ring-2 focus-visible:ring-gold"
              >
                Produtos
              </button>
              <button
                type="button"
                onClick={() => scrollTo("atacado")}
                className="rounded-sm text-sm text-cream/65 outline-hidden transition-colors hover:text-gold focus-visible:ring-2 focus-visible:ring-gold"
              >
                Atacado
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-cream/10">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-6 py-5 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between lg:px-16">
            <p>© 2026 GJoias. Catálogo demonstrativo.</p>
            <p>Nomes e preços dos produtos são fictícios.</p>
          </div>
        </div>
      </footer>

      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} lines={cart} onLinesChange={setCart} />
      <Dialog.Root open={favoritesOpen} onOpenChange={setFavoritesOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-brand-black/75" />
          <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col bg-background text-foreground shadow-xl">
            <div className="flex items-center justify-between border-b border-border p-5">
              <div>
                <Dialog.Title className="text-xl font-bold">Seus favoritos</Dialog.Title>
                <Dialog.Description className="mt-1 text-sm text-muted-foreground">
                  Produtos que você marcou com o coração.
                </Dialog.Description>
              </div>
              <Dialog.Close
                aria-label="Fechar favoritos"
                className="rounded-md p-3 focus-visible:ring-2 focus-visible:ring-gold"
              >
                <X className="size-5" />
              </Dialog.Close>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              {favorites.length === 0 ? (
                <p className="py-12 text-center text-muted-foreground">
                  Você ainda não tem favoritos. Toque no coração de um produto para adicioná-lo.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {favoriteProducts(products, favorites).map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      favorite
                      onToggleFavorite={toggleFavorite}
                      onAdd={addProduct}
                    />
                  ))}
                </div>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
