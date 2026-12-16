import type { CategoryFilter, Product } from "@/data/products";

export function sortProducts(catalog: Product[], order: string) {
  return [...catalog].sort((a, b) =>
    order === "menor" ? a.price - b.price : order === "maior" ? b.price - a.price : 0,
  );
}

export function favoriteProducts(catalog: Product[], favorites: string[]) {
  return catalog.filter((product) => favorites.includes(product.id));
}

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
}

export function searchProducts(
  catalog: Product[],
  query: string,
  category: CategoryFilter = "Todos",
) {
  const text = normalize(query.trim());
  return catalog.filter(
    (product) =>
      (category === "Todos" || product.category === category) &&
      (!text || normalize(`${product.name} ${product.category} ${product.detail}`).includes(text)),
  );
}
