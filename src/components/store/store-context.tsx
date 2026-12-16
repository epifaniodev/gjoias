import { createContext, useContext, useState, type ReactNode } from "react";
import type { Product } from "@/data/products";
import { addToCart, setCartQuantity, type CartLine } from "@/lib/cart";

interface StoreState {
  cart: CartLine[];
  favorites: string[];
  setCart: (cart: CartLine[]) => void;
  addProduct: (product: Product) => void;
  changeQuantity: (id: string, quantity: number) => void;
  toggleFavorite: (id: string) => void;
}
const StoreContext = createContext<StoreState | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  return (
    <StoreContext.Provider
      value={{
        cart,
        favorites,
        setCart,
        addProduct: (product) => setCart((lines) => addToCart(lines, product)),
        changeQuantity: (id, quantity) => setCart((lines) => setCartQuantity(lines, id, quantity)),
        toggleFavorite: (id) =>
          setFavorites((current) =>
            current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
          ),
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("StoreProvider required");
  return value;
}
