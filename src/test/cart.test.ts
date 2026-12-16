import { describe, expect, it } from "vitest";

import { products } from "@/data/products";
import { addToCart, cartItemCount, cartTotal, formatPrice, setCartQuantity } from "@/lib/cart";

const firstProduct = products[0];
const secondProduct = products[1];

if (!firstProduct || !secondProduct) {
  throw new Error("O catálogo de teste precisa de dois produtos.");
}

describe("Sacola", () => {
  it("soma a quantidade ao adicionar duas vezes o mesmo produto", () => {
    const withOne = addToCart([], firstProduct);
    const withTwo = addToCart(withOne, firstProduct);

    expect(withTwo).toHaveLength(1);
    expect(cartItemCount(withTwo)).toBe(2);
  });

  it("calcula o total usando preço e quantidade de cada produto", () => {
    const lines = addToCart(addToCart([], firstProduct), secondProduct);
    const withTwoOfFirst = addToCart(lines, firstProduct);

    expect(cartTotal(withTwoOfFirst)).toBeCloseTo(firstProduct.price * 2 + secondProduct.price);
  });

  it("remove o item quando sua quantidade chega a zero", () => {
    const lines = addToCart([], firstProduct);

    expect(setCartQuantity(lines, firstProduct.id, 0)).toEqual([]);
  });

  it("formata valores em reais no padrão brasileiro", () => {
    expect(formatPrice(349.9)).toBe("R$ 349,90");
  });
});
