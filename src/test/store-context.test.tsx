import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StoreProvider, useStore } from "@/components/store/store-context";
import { products } from "@/data/products";
import { cartTotal } from "@/lib/cart";
import type { ReactNode } from "react";
function wrapper({ children }: { children: ReactNode }) {
  return <StoreProvider>{children}</StoreProvider>;
}
describe("Seleções compartilhadas da loja", () => {
  it("mantém quantidade e favoritos no estado usado por todas as páginas", () => {
    const product = products[0];
    if (!product) throw new Error("Produto necessário");
    const { result } = renderHook(() => useStore(), { wrapper });
    act(() => {
      result.current.addProduct(product);
      result.current.addProduct(product);
      result.current.toggleFavorite(product.id);
    });
    expect(result.current.cart[0]?.quantity).toBe(2);
    expect(cartTotal(result.current.cart)).toBeCloseTo(product.price * 2);
    expect(result.current.favorites).toEqual([product.id]);
    act(() => {
      result.current.changeQuantity(product.id, 0);
      result.current.toggleFavorite(product.id);
    });
    expect(result.current.cart).toEqual([]);
    expect(result.current.favorites).toEqual([]);
  });
});
