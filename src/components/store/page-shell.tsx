import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { logoImageUrl, categoryFilters, type CategoryFilter } from "@/data/products";
import { useStore } from "./store-context";
import { cartItemCount } from "@/lib/cart";
import { WhatsAppContact } from "./whatsapp-contact";
import { Header } from "./header";

export function PageShell({ children }: { children: ReactNode }) {
  const { favorites, cart } = useStore();
  const [query, setQuery] = useState("");
  const pathname = useLocation({ select: (location) => location.pathname });
  const navigate = useNavigate();
  useEffect(() => {
    setQuery("");
  }, [pathname]);
  function selectCategory(category: CategoryFilter) {
    if (category === "Todos")
      void navigate({ to: "/catalogo", search: { q: "", sort: "destaques" } });
    else
      void navigate({
        to: "/categoria/$categoria",
        params: { categoria: category },
        search: { q: "", sort: "destaques" },
      });
  }
  return (
    <div className="replica-site">
      <Header
        query={query}
        onQueryChange={setQuery}
        onSearchSubmit={() => {
          void navigate({ to: "/catalogo", search: { q: query, sort: "destaques" } });
          setQuery("");
        }}
        cartCount={cartItemCount(cart)}
        favoritesCount={favorites.length}
        onCartOpen={() => void navigate({ to: "/carrinho" })}
        onFavoritesOpen={() => void navigate({ to: "/favoritos" })}
        onCategorySelect={selectCategory}
        onScrollTo={(id) =>
          void navigate({ to: "/", ...(id === "atacado" ? { hash: "atacado" } : {}) })
        }
      />
      <main className={pathname === "/" ? "store-home-main" : "replica-main"}>{children}</main>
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
                <Link
                  key={filter}
                  to="/categoria/$categoria"
                  params={{ categoria: filter }}
                  search={{ q: "", sort: "destaques" }}
                  className="rounded-sm text-sm text-cream/65 outline-hidden transition-colors hover:text-gold focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {filter}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-xs font-bold tracking-[0.18em] text-gold uppercase">Navegação</h2>
            <div className="mt-4 flex flex-col items-start gap-3">
              <Link
                to="/"
                className="rounded-sm text-sm text-cream/65 outline-hidden transition-colors hover:text-gold focus-visible:ring-2 focus-visible:ring-gold"
              >
                Início
              </Link>
              <Link
                to="/catalogo"
                search={{ q: "", sort: "destaques" }}
                className="rounded-sm text-sm text-cream/65 outline-hidden transition-colors hover:text-gold focus-visible:ring-2 focus-visible:ring-gold"
              >
                Produtos
              </Link>
              <Link
                to="/"
                hash="atacado"
                className="rounded-sm text-sm text-cream/65 outline-hidden transition-colors hover:text-gold focus-visible:ring-2 focus-visible:ring-gold"
              >
                Atacado
              </Link>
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

      <WhatsAppContact />
    </div>
  );
}
