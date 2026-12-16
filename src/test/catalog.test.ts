import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { favoriteProducts, searchProducts, sortProducts } from "@/lib/catalog";

describe("Busca dinâmica de produtos", () => {
  it("filtra as categorias sem misturar produtos de outras seleções", () => {
    expect(searchProducts(products, "", "Relógios").map((p) => p.id)).toEqual([
      "relogios-duo-verde",
      "relogios-duo-classico",
    ]);
    expect(searchProducts(products, "", "Cordões").map((p) => p.id)).toEqual([
      "selecao-branco-gold",
      "selecao-sao-bento",
      "selecao-duas-cruzes",
    ]);
    expect(searchProducts(products, "", "Todos")).toHaveLength(11);
  });
  it("combina busca e categoria e recupera a seleção ao limpar a busca", () => {
    expect(searchProducts(products, "verde", "Cordões")).toEqual([]);
    expect(searchProducts(products, "verde", "Relógios").map((p) => p.id)).toEqual([
      "relogios-duo-verde",
    ]);
    expect(searchProducts(products, "", "Relógios")).toHaveLength(2);
  });
  it("ordena preços sem mudar a seleção original", () => {
    const selected = products.slice(0, 3);
    expect(sortProducts(selected, "menor").map((p) => p.price)).toEqual([349.9, 429.9, 459.9]);
    expect(sortProducts(selected, "maior").map((p) => p.price)).toEqual([459.9, 429.9, 349.9]);
    expect(selected.map((p) => p.price)).toEqual([349.9, 459.9, 429.9]);
  });
  it("mostra nos favoritos apenas os produtos marcados com coração", () => {
    expect(favoriteProducts(products, ["relogios-duo-verde"]).map((p) => p.id)).toEqual([
      "relogios-duo-verde",
    ]);
    expect(favoriteProducts(products, [])).toEqual([]);
  });
  it("encontra produtos pelo texto digitado sem precisar enviar a busca", () => {
    expect(searchProducts(products, "duo verde").map((p) => p.id)).toEqual(["relogios-duo-verde"]);
  });
  it("ignora espaços, maiúsculas e acentos", () => {
    expect(searchProducts(products, "  SAO BENTO ").map((p) => p.id)).toEqual([
      "selecao-sao-bento",
    ]);
  });
  it("não mostra produtos para uma busca sem correspondência", () => {
    expect(searchProducts(products, "inexistente")).toEqual([]);
  });
});
