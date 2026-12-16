import { createFileRoute } from "@tanstack/react-router";
import { CartPage } from "@/components/store/cart-page";
import { pageMeta } from "@/lib/page-meta";
export const Route = createFileRoute("/carrinho")({
  head: () => pageMeta("Meu Carrinho", "Revise sua seleção de produtos GJoias."),
  component: CartPage,
});
