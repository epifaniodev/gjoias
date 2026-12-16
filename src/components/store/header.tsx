import { useEffect, useRef, useState, type FormEvent } from "react";
import { ChevronDown, Menu, Search, ShoppingCart, UserRound, X } from "lucide-react";

import { logoImageUrl, type CategoryFilter } from "@/data/products";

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
}

function SearchInput({ id, query, onQueryChange, className }: SearchInputProps) {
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
    <input
      ref={inputRef}
      id={id}
      type="search"
      suppressHydrationWarning
      defaultValue={query}
      onChange={(event) => onQueryChange(event.target.value)}
      placeholder="Buscar produtos..."
      className={className}
    />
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
  const [menuOpen, setMenuOpen] = useState(false);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearchSubmit();
  }

  function selectCategory(category: CategoryFilter) {
    setMenuOpen(false);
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
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="rounded-md p-3 text-cream transition-colors outline-hidden hover:bg-cream/10 hover:text-gold focus-visible:ring-2 focus-visible:ring-gold md:hidden"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X className="size-6" aria-hidden="true" />
              ) : (
                <Menu className="size-6" aria-hidden="true" />
              )}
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
              className="h-11 w-full rounded-md border border-cream/10 bg-brand-surface pr-4 pl-12 text-sm text-cream outline-hidden placeholder:text-cream/45 focus:border-gold focus:ring-2 focus:ring-gold/30"
            />
          </form>
        </div>
      </div>

      <nav className="hidden bg-cream text-brand-black md:block" aria-label="Navegação principal">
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

      {menuOpen ? (
        <nav
          className="border-t border-border bg-cream px-5 py-4 text-brand-black md:hidden"
          aria-label="Navegação móvel"
        >
          <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onScrollTo("inicio");
              }}
              className="rounded-md bg-secondary px-4 py-3 text-left text-sm font-bold text-gold-dark"
            >
              Início
            </button>
            {categoryLinks.map((link) => (
              <button
                key={link.value}
                type="button"
                onClick={() => selectCategory(link.value)}
                className="rounded-md px-4 py-3 text-left text-sm font-semibold hover:bg-secondary"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onScrollTo("atacado");
              }}
              className="rounded-md px-4 py-3 text-left text-sm font-semibold hover:bg-secondary"
            >
              Atacado
            </button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
