import { Link } from "@tanstack/react-router";
import { Filter, LayoutGrid, Link2, Layers, Watch, Cross } from "lucide-react";
import { useState } from "react";
import { products, categoryFilters, type CategoryFilter } from "@/data/products";
import { searchProducts, sortProducts } from "@/lib/catalog";
import { ProductCard } from "./product-card";
import { Hero } from "./hero";
import { PageShell } from "./page-shell";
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
  return (
    <PageShell>
      {category ? (
        <section className="category-page-banner">
          <div>
            <p className="replica-breadcrumb">
              <Link to="/">Início</Link> › {category}
            </p>
            <h1>{category}</h1>
            <p>Descubra a seleção GJoias de {category.toLocaleLowerCase("pt-BR")}.</p>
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
            {categoryFilters.slice(1).map((item) => (
              <Link key={item} to="/categoria/$categoria" params={{ categoria: item }}>
                {item}
              </Link>
            ))}
            <p className="text-xs text-muted-foreground">
              Filtros disponíveis para os produtos enviados.
            </p>
          </aside>
        ) : null}
        <section className="catalog-results" id="catalog-results">
          <div className="catalog-toolbar">
            <div>
              <h2>{category ? `${list.length} produtos encontrados` : "Todos os Produtos"}</h2>
              {!category ? (
                <input
                  aria-label="Pesquisar produtos"
                  placeholder="Buscar produtos..."
                  value={query}
                  onChange={(e) => onChange(e.target.value, sort)}
                />
              ) : (
                <button className="mobile-filter" onClick={() => setFiltersOpen(!filtersOpen)}>
                  <Filter size={16} /> Filtrar
                </button>
              )}
            </div>
            <select
              aria-label="Ordenar produtos"
              value={sort}
              onChange={(e) => onChange(query, e.target.value)}
            >
              <option value="destaques">Mais vendidos</option>
              <option value="menor">Menor preço</option>
              <option value="maior">Maior preço</option>
            </select>
          </div>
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
          {!list.length ? <p>Nenhum produto encontrado.</p> : null}
        </section>
      </div>
    </PageShell>
  );
}
