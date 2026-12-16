import { useMemo, useState } from "react";
import {
  ArrowRight,
  ChevronRight,
  CreditCard,
  Package,
  SearchX,
  ShieldCheck,
  Sparkles,
  Truck,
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

const benefits = [
  { icon: Truck, title: "Enviamos para", description: "todo o Brasil" },
  { icon: ShieldCheck, title: "Compra segura", description: "e garantida" },
  { icon: CreditCard, title: "Pagamento facilitado", description: "em até 12x" },
  { icon: Package, title: "Atacado", description: "para revendedores" },
];

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
}

export function Storefront() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("Todos");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const visibleProducts = useMemo(() => {
    const normalizedQuery = normalize(query.trim());

    return products.filter((product) => {
      const matchesCategory = category === "Todos" || product.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        normalize(`${product.name} ${product.category} ${product.detail}`).includes(
          normalizedQuery,
        );

      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function selectCategory(nextCategory: CategoryFilter) {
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
        onQueryChange={setQuery}
        onSearchSubmit={submitSearch}
        cartCount={cartItemCount(cart)}
        onCartOpen={() => setCartOpen(true)}
        onCategorySelect={selectCategory}
        onScrollTo={scrollTo}
      />

      <main>
        <Hero onShop={() => selectCategory("Todos")} onKits={() => selectCategory("Kits")} />

        <section className="border-b border-border bg-cream" aria-label="Vantagens da loja">
          <div className="mx-auto grid max-w-[1440px] grid-cols-2 px-5 py-7 sm:px-8 lg:grid-cols-4 lg:px-12">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className={`flex items-center gap-3 px-2 py-4 sm:gap-4 lg:px-8 ${
                  index > 0 ? "lg:border-l lg:border-border" : ""
                }`}
              >
                <benefit.icon
                  className="size-8 shrink-0 text-brand-black"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <h2 className="text-xs leading-tight font-extrabold text-brand-black sm:text-sm">
                    {benefit.title}
                  </h2>
                  <p className="mt-0.5 text-xs leading-tight text-muted-foreground sm:text-sm">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          className="mx-auto max-w-[1440px] px-5 pt-10 sm:px-8 lg:px-12"
          aria-labelledby="categories-title"
        >
          <h2 id="categories-title" className="sr-only">
            Compre por categoria
          </h2>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
            {categoryCards.map((card) => (
              <button
                key={card.name}
                type="button"
                onClick={() => selectCategory(card.name)}
                className="group relative isolate aspect-[4/3] overflow-hidden rounded-xl bg-brand-black text-left shadow-sm outline-hidden focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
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
                <span className="absolute right-4 bottom-4 left-4 flex items-center justify-between text-base font-extrabold text-cream sm:text-xl">
                  {card.name}
                  <ChevronRight
                    className="size-5 text-gold transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </button>
            ))}
          </div>
        </section>

        <section
          id="produtos"
          className="mx-auto max-w-[1440px] scroll-mt-40 px-5 py-12 sm:px-8 lg:px-12 lg:py-16"
          aria-labelledby="products-title"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-gold-dark uppercase">
                <Sparkles className="size-4" aria-hidden="true" />
                Seleção para presentear
              </div>
              <h2
                id="products-title"
                className="mt-2 font-display text-4xl font-extrabold tracking-tight uppercase sm:text-5xl"
              >
                Produtos em destaque
              </h2>
              <span className="mt-3 block h-1 w-16 bg-gold" aria-hidden="true" />
            </div>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                selectCategory("Todos");
              }}
              className="flex items-center gap-1 rounded-sm text-sm font-bold text-foreground outline-hidden transition-colors hover:text-gold-dark focus-visible:ring-2 focus-visible:ring-gold"
            >
              Ver todos os produtos
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div
            className="mt-8 flex flex-wrap items-center gap-2"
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

          {visibleProducts.length > 0 ? (
            <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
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
    </div>
  );
}
