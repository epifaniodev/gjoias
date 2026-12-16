import type { CategoryFilter, Product } from "@/data/products";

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
