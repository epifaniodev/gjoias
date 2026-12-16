import { useEffect, useRef, useState, type FormEvent } from "react";
import { ChevronDown, Search, ShoppingCart, UserRound } from "lucide-react";

import { logoImageUrl, products, type CategoryFilter } from "@/data/products";

import { searchProducts } from "@/lib/catalog";
import { formatPrice } from "@/lib/cart";

interface HeaderProps {
  query: string;
  onQueryChange: (query: string) => void;
  onSearchSubmit: () => void;
  cartCount: number;
  onCartOpen: () => void;
  onCategorySelect: (category: CategoryFilter) => void;
  onScrollTo: (id: string) => void;
}

const categoryLinks: { label: string; value: CategoryFilter }[] = [
  { label: "Cordões", value: "Cordões" },
  { label: "Pingentes", value: "Pingentes" },
  { label: "Relógios", value: "Relógios" },
  { label: "Kits", value: "Kits" },
];

interface SearchInputProps {
  id: string;
  query: string;
  onQueryChange: (query: string) => void;
  className: string;
  onSearchSubmit: () => void;
}

function SearchInput({ id, query, onQueryChange, className, onSearchSubmit }: SearchInputProps) {
  const [resultsOpen, setResultsOpen] = useState(false);
  const matches = searchProducts(products, query);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!inputRef.current) return;

    // SSR injects a transparent caret; restore it when the input becomes interactive.
    inputRef.current.style.caretColor = "currentColor";
    if (inputRef.current.value !== query) {
      inputRef.current.value = query;
    }
  }, [query]);

  return (
    <>
      <input
        ref={inputRef}
        id={id}
        type="search"
        suppressHydrationWarning
        defaultValue={query}
        onChange={(event) => {
          onQueryChange(event.target.value);
          setResultsOpen(true);
        }}
        onFocus={() => setResultsOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "Escape" || event.key === "Enter") setResultsOpen(false);
        }}
        placeholder="Buscar produtos..."
        className={className}
      />
      {resultsOpen && query.trim() ? (
        <div
          className="search-results absolute top-full right-0 left-0 z-50 mt-2 max-h-72 overflow-y-auto rounded-md border border-border bg-cream p-2 text-brand-black shadow-lg"
          aria-label="Resultados da busca"
          aria-live="polite"
        >
          <p className="px-2 py-2 text-xs text-muted-foreground">
            {matches.length} {matches.length === 1 ? "produto encontrado" : "produtos encontrados"}
          </p>
          {matches.map((product) => (
            <button
              key={product.id}
              type="button"
              className="flex w-full items-center justify-between gap-3 rounded-sm px-2 py-3 text-left text-xs hover:bg-secondary focus-visible:ring-2 focus-visible:ring-gold"
              onClick={() => {
                onQueryChange(product.name);
                setResultsOpen(false);
                onSearchSubmit();
              }}
            >
              <span className="font-bold">{product.name}</span>
              <span className="shrink-0">{formatPrice(product.price)}</span>
            </button>
          ))}
          {matches.length === 0 ? (
            <p className="px-2 py-3 text-sm">Nenhum produto encontrado. Tente outro nome.</p>
          ) : null}
        </div>
      ) : null}
    </>
  );
}

export function Header({
  query,
  onQueryChange,
  onSearchSubmit,
  cartCount,
  onCartOpen,
  onCategorySelect,
  onScrollTo,
}: HeaderProps) {
  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearchSubmit();
  }

  function selectCategory(category: CategoryFilter) {
    onCategorySelect(category);
  }

  return (
    <header className="store-header sticky top-0 z-40">
      <div className="bg-brand-black text-cream">
        <div className="header-main store-container grid grid-cols-[1fr_auto] items-center">
          <button
            type="button"
            onClick={() => onScrollTo("inicio")}
            className="flex w-fit items-center gap-3 rounded-sm text-left outline-hidden focus-visible:ring-2 focus-visible:ring-gold"
            aria-label="GJoias — voltar ao início"
          >
            <img src={logoImageUrl} alt="GJoias" width={640} height={640} className="header-logo" />
          </button>

          <form
            onSubmit={submitSearch}
            className="header-search relative hidden md:block"
            role="search"
          >
            <label htmlFor="desktop-search" className="sr-only">
              Buscar produtos
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <SearchInput
              id="desktop-search"
              query={query}
              onQueryChange={onQueryChange}
              onSearchSubmit={onSearchSubmit}
              className="desktop-search h-12 w-full rounded-md bg-brand-surface pr-4 pl-12 text-sm text-cream outline-hidden placeholder:text-cream/60 focus:ring-2 focus:ring-gold/30"
            />
          </form>

          <div className="header-actions flex items-center justify-end gap-2">
            <UserRound className="account-icon" strokeWidth={1.6} aria-hidden="true" />
            <button
              type="button"
              onClick={onCartOpen}
              className="relative rounded-md p-3 text-cream transition-colors outline-hidden hover:bg-cream/10 hover:text-gold focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="Abrir sacola"
            >
              <ShoppingCart className="size-6" strokeWidth={1.6} aria-hidden="true" />
              <span className="absolute -top-0.5 -right-0.5 grid min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-extrabold text-brand-black">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        <div className="px-5 pb-4 sm:px-8 md:hidden">
          <form onSubmit={submitSearch} className="relative" role="search">
            <label htmlFor="mobile-search" className="sr-only">
              Buscar produtos
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-cream/50"
              aria-hidden="true"
            />
            <SearchInput
              id="mobile-search"
              query={query}
              onQueryChange={onQueryChange}
              onSearchSubmit={onSearchSubmit}
              className="h-11 w-full rounded-md border border-cream/10 bg-brand-surface pr-4 pl-12 text-sm text-cream outline-hidden placeholder:text-cream/45 focus:border-gold focus:ring-2 focus:ring-gold/30"
            />
          </form>
        </div>
      </div>

      <nav
        className="category-navigation bg-cream text-brand-black"
        aria-label="Navegação principal"
      >
        <div className="header-nav store-container flex items-center justify-center">
          <button
            type="button"
            onClick={() => onScrollTo("inicio")}
            className="border-b-2 border-gold px-2 py-3 text-sm font-bold text-gold-dark transition-colors hover:text-gold-dark"
          >
            Início
          </button>
          {categoryLinks.map((link) => (
            <button
              key={link.value}
              type="button"
              onClick={() => selectCategory(link.value)}
              className="border-b-2 border-transparent px-2 py-3 text-sm font-semibold transition-colors hover:border-gold hover:text-gold-dark"
            >
              {link.label}
              {link.value === "Cordões" ? (
                <ChevronDown className="ml-1 inline size-3" aria-hidden="true" />
              ) : null}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onScrollTo("atacado")}
            className="border-b-2 border-transparent px-2 py-3 text-sm font-semibold transition-colors hover:border-gold hover:text-gold-dark"
          >
            Atacado
          </button>
        </div>
      </nav>
    </header>
  );
}
