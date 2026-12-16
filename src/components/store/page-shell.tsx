import { Link } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingCart, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useState, type ReactNode } from "react";
import { logoImageUrl, categoryFilters, products } from "@/data/products";
import { searchProducts } from "@/lib/catalog";
import { formatPrice } from "@/lib/cart";
import { useStore } from "./store-context";
import { cartItemCount } from "@/lib/cart";

export function PageShell({ children }: { children: ReactNode }) {
  const { favorites, cart } = useStore();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <div className="replica-site">
      <header className="replica-header">
        <div className="replica-top">
          <button
            aria-label="Abrir menu"
            disabled={!ready}
            onClick={() => setOpen(true)}
            className="replica-menu"
          >
            <Menu />
          </button>
          <Link to="/" className="replica-logo">
            <img src={logoImageUrl} width={640} height={640} alt="GJoias" />
          </Link>
          <div className="replica-search">
            <Search size={18} />
            <input
              aria-label="Buscar produtos"
              placeholder="Buscar produtos..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              suppressHydrationWarning
            />
            {query.trim() ? (
              <div className="replica-suggestions">
                {searchProducts(products, query)
                  .slice(0, 4)
                  .map((product) => (
                    <Link
                      key={product.id}
                      to="/produto/$id"
                      params={{ id: product.id }}
                      onClick={() => setQuery("")}
                    >
                      <span>{product.name}</span>
                      <strong>{formatPrice(product.price)}</strong>
                    </Link>
                  ))}
                {!searchProducts(products, query).length ? <p>Nenhum produto encontrado.</p> : null}
                <Link to="/catalogo" search={{ q: query }} onClick={() => setQuery("")}>
                  Ver todos os resultados →
                </Link>
              </div>
            ) : null}
          </div>
          <div className="replica-actions">
            <Link to="/favoritos" aria-label="Abrir favoritos">
              <Heart />
              {favorites.length ? <span>{favorites.length}</span> : null}
            </Link>
            <Link to="/carrinho" aria-label="Abrir sacola">
              <ShoppingCart />
              <span>{cartItemCount(cart)}</span>
            </Link>
          </div>
        </div>
        <nav className="replica-nav" aria-label="Navegação principal">
          <Link to="/">Início</Link>
          <Link to="/catalogo">Catálogo</Link>
          {categoryFilters.slice(1).map((category) => (
            <Link key={category} to="/categoria/$categoria" params={{ categoria: category }}>
              {category}
            </Link>
          ))}
        </nav>
      </header>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-brand-black/75" />
          <Dialog.Content className="fixed inset-y-0 left-0 z-50 w-[85%] max-w-sm bg-background p-6 text-foreground">
            <div className="flex justify-between">
              <Dialog.Title className="text-xl font-bold">Menu</Dialog.Title>
              <Dialog.Close aria-label="Fechar menu">
                <X />
              </Dialog.Close>
            </div>
            <Dialog.Description className="mt-2 text-sm text-muted-foreground">
              Explore a loja GJoias.
            </Dialog.Description>
            <nav className="mt-6 flex flex-col gap-5">
              <Link to="/" onClick={() => setOpen(false)}>
                Início
              </Link>
              <Link to="/catalogo" onClick={() => setOpen(false)}>
                Catálogo
              </Link>
              {categoryFilters.slice(1).map((category) => (
                <Link
                  key={category}
                  to="/categoria/$categoria"
                  params={{ categoria: category }}
                  onClick={() => setOpen(false)}
                >
                  {category}
                </Link>
              ))}
              <Link to="/favoritos" onClick={() => setOpen(false)}>
                Favoritos
              </Link>
              <Link to="/carrinho" onClick={() => setOpen(false)}>
                Carrinho
              </Link>
            </nav>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <main className="replica-main">{children}</main>
      <footer className="replica-footer">
        <img src={logoImageUrl} alt="GJoias" width={640} height={640} loading="lazy" />
        <p>GJoias — estilo, significado e brilho.</p>
        <Link to="/catalogo">Explorar produtos</Link>
      </footer>
    </div>
  );
}
