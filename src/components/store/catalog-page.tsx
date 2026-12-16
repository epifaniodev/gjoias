import { Link } from "@tanstack/react-router";
import { Filter, LayoutGrid, Link2, Layers, Watch, Cross, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { useState } from "react";
import { products, categoryFilters, type CategoryFilter } from "@/data/products";
import { searchProducts, sortProducts } from "@/lib/catalog";
import { ProductCard } from "./product-card";
import { Hero } from "./hero";
import { useStore } from "./store-context";

interface Props {
  category?: string;
  query: string;
  sort: string;
  onChange: (query: string, sort: string) => void;
}
export function CatalogPage({ category, query, sort, onChange }: Props) {
  const store = useStore();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const safeCategory: CategoryFilter = categoryFilters.find((item) => item === category) ?? "Todos";
  const list = sortProducts(searchProducts(products, query, safeCategory), sort);
  const icons = [LayoutGrid, Link2, Cross, Watch, Layers];
  const categoryChoices = (
    <nav className="catalog-category-choices" aria-label="Filtrar por categoria">
      {categoryFilters.map((item) => (
        <Link
          key={item}
          to={item === "Todos" ? "/catalogo" : "/categoria/$categoria"}
          params={{ categoria: item }}
          search={{ q: "", sort }}
          aria-current={safeCategory === item ? "page" : undefined}
          onClick={() => setFiltersOpen(false)}
        >
          {item}
          <span>{searchProducts(products, "", item).length}</span>
        </Link>
      ))}
    </nav>
  );
  return (
    <>
      {category ? (
        <section className="category-page-banner">
          <div>
            <p className="replica-breadcrumb">
              <Link to="/">Início</Link> › {category}
            </p>
            <h1>{safeCategory}</h1>
            <p>Descubra a seleção GJoias de {safeCategory.toLocaleLowerCase("pt-BR")}.</p>
          </div>
          <img
            src={products.find((p) => p.category === safeCategory)?.image}
            alt=""
            width={960}
            height={1280}
          />
        </section>
      ) : (
        <>
          <div className="catalog-campaign">
            <Hero
              onShop={() =>
                document.getElementById("catalog-results")?.scrollIntoView({ behavior: "smooth" })
              }
            />
          </div>
          <section className="category-options">
            <h2>Categorias</h2>
            <div>
              {categoryFilters.map((item, index) => {
                const Icon = icons[index] ?? LayoutGrid;
                return (
                  <Link
                    key={item}
                    to={item === "Todos" ? "/catalogo" : "/categoria/$categoria"}
                    params={{ categoria: item }}
                    search={{ q: "", sort }}
                    aria-current={safeCategory === item ? "page" : undefined}
                  >
                    <Icon size={24} />
                    {item}
                  </Link>
                );
              })}
            </div>
          </section>
        </>
      )}
      <div className={`catalog-layout ${category ? "with-sidebar" : ""}`}>
        {category ? (
          <aside className={`catalog-sidebar ${filtersOpen ? "is-open" : ""}`}>
            <h2>
              <Filter size={18} /> Filtrar por
            </h2>
            <label>
              Pesquisar
              <input
                aria-label="Filtrar produtos"
                value={query}
                onChange={(e) => onChange(e.target.value, sort)}
                placeholder="Nome do produto"
              />
            </label>
            <h3>Categoria</h3>
            {categoryChoices}
            <p className="text-xs text-muted-foreground">
              Filtros disponíveis para os produtos enviados.
            </p>
          </aside>
        ) : null}
        <section className="catalog-results" id="catalog-results">
          <div className="catalog-toolbar">
            <div>
              <h2>{category ? safeCategory : "Todos os Produtos"}</h2>
              <p className="catalog-count" role="status">
                {list.length} {list.length === 1 ? "produto encontrado" : "produtos encontrados"}
                {query ? ` para “${query}”` : ""}
              </p>
              <input
                aria-label="Pesquisar produtos"
                placeholder="Buscar produtos..."
                value={query}
                onChange={(e) => onChange(e.target.value, sort)}
              />
              {category ? (
                <button className="mobile-filter" onClick={() => setFiltersOpen(true)}>
                  <Filter size={16} /> Filtrar
                </button>
              ) : null}
            </div>
            <select
              aria-label="Ordenar produtos"
              value={sort}
              onChange={(e) => onChange(query, e.target.value)}
            >
              <option value="destaques">Destaques</option>
              <option value="menor">Menor preço</option>
              <option value="maior">Maior preço</option>
            </select>
          </div>
          {query ? (
            <button className="clear-catalog-filter" onClick={() => onChange("", sort)}>
              <X size={14} /> Limpar busca
            </button>
          ) : null}
          <div className="replica-product-grid">
            {list.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                favorite={store.favorites.includes(product.id)}
                onToggleFavorite={store.toggleFavorite}
                onAdd={store.addProduct}
                {...(!category ? { buyLabel: "Comprar" } : {})}
              />
            ))}
          </div>
          {!list.length ? (
            <div className="catalog-empty">
              <h3>Nenhum produto encontrado.</h3>
              <p>Tente outro nome ou escolha outra categoria.</p>
              <button className="replica-gold-button" onClick={() => onChange("", sort)}>
                Limpar busca
              </button>
              <Link to="/catalogo" search={{ q: "", sort: "destaques" }}>
                Ver todos os produtos
              </Link>
            </div>
          ) : null}
        </section>
      </div>
      <Dialog.Root open={filtersOpen} onOpenChange={setFiltersOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-brand-black/75" />
          <Dialog.Content className="catalog-filter-dialog fixed inset-x-0 bottom-0 z-50 rounded-t-2xl bg-background p-6 text-foreground">
            <div className="flex items-center justify-between">
              <Dialog.Title className="text-xl font-bold">Filtrar produtos</Dialog.Title>
              <Dialog.Close aria-label="Fechar filtros">
                <X />
              </Dialog.Close>
            </div>
            <Dialog.Description className="mt-2 text-sm text-muted-foreground">
              Escolha a categoria para ver os produtos disponíveis.
            </Dialog.Description>
            {categoryChoices}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
