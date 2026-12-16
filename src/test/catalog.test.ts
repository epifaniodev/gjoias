import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { favoriteProducts, searchProducts } from "@/lib/catalog";

describe("Busca dinâmica de produtos", () => {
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
