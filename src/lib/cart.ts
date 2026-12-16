import type { Product } from "@/data/products";

export interface CartLine {
  product: Product;
  quantity: number;
}

export function addToCart(lines: CartLine[], product: Product): CartLine[] {
  const existing = lines.find((line) => line.product.id === product.id);

  if (!existing) {
    return [...lines, { product, quantity: 1 }];
  }

  return lines.map((line) =>
    line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line,
  );
}

export function setCartQuantity(
  lines: CartLine[],
  productId: string,
  quantity: number,
): CartLine[] {
  if (quantity <= 0) {
    return lines.filter((line) => line.product.id !== productId);
  }

  return lines.map((line) => (line.product.id === productId ? { ...line, quantity } : line));
}

export function cartItemCount(lines: CartLine[]): number {
  return lines.reduce((total, line) => total + line.quantity, 0);
}

export function cartTotal(lines: CartLine[]): number {
  return lines.reduce((total, line) => total + line.product.price * line.quantity, 0);
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
    .format(value)
    .replace(/\u00a0/g, " ");
}
