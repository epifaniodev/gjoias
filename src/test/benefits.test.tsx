import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Storefront } from "@/components/store/storefront";
import { StoreProvider } from "@/components/store/store-context";
import type { ReactNode } from "react";
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: ReactNode }) => <span>{children}</span>,
}));

vi.mock("@/components/store/header", () => ({ Header: () => null }));
vi.mock("@/components/store/hero", () => ({ Hero: () => null }));
vi.mock("@/components/store/product-card", () => ({ ProductCard: () => null }));
vi.mock("@/components/store/cart-drawer", () => ({ CartDrawer: () => null }));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
function setup(reduced = false) {
  vi.useFakeTimers();
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query.includes("reduced-motion") ? reduced : true,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  render(
    <StoreProvider>
      <Storefront />
    </StoreProvider>,
  );
  const strip = screen
    .getByRole("region", { name: "Vantagens da loja" })
    .querySelector(".benefits-inner");
  if (!(strip instanceof HTMLElement)) throw new Error("Faixa necessária");
  Object.defineProperty(strip, "clientWidth", { value: 393 });
  const scrollTo = vi.fn(({ left }: { left: number }) => {
    strip.scrollLeft = left;
  });
  Object.defineProperty(strip, "scrollTo", { value: scrollTo });
  return { strip, scrollTo };
}
describe("Avanço dos benefícios em pares", () => {
  it("alterna o primeiro e o segundo par a cada intervalo", () => {
    const { scrollTo } = setup();
    act(() => vi.advanceTimersByTime(3500));
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 393, behavior: "smooth" });
    act(() => vi.advanceTimersByTime(3500));
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 0, behavior: "smooth" });
  });
  it("interrompe o avanço quando a pessoa desliza", () => {
    const { strip, scrollTo } = setup();
    fireEvent.touchStart(strip);
    act(() => vi.advanceTimersByTime(7000));
    expect(scrollTo).not.toHaveBeenCalled();
  });
  it("permite escolher um par e interrompe o avanço automático", () => {
    const { scrollTo } = setup();
    fireEvent.click(screen.getByRole("button", { name: "Mostrar benefícios 3 e 4" }));
    expect(scrollTo).toHaveBeenCalledWith({ left: 393, behavior: "smooth" });
    act(() => vi.advanceTimersByTime(7000));
    expect(scrollTo).toHaveBeenCalledTimes(1);
  });
  it("não inicia automaticamente para quem prefere movimento reduzido", () => {
    const { scrollTo } = setup(true);
    act(() => vi.advanceTimersByTime(7000));
    expect(scrollTo).not.toHaveBeenCalled();
  });
});
