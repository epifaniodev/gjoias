import { createFileRoute } from "@tanstack/react-router";
import { CheckoutPage } from "@/components/store/checkout-page";
import { pageMeta } from "@/lib/page-meta";
export const Route = createFileRoute("/checkout")({
  head: () => pageMeta("Finalizar Compra", "Finalização demonstrativa da seleção GJoias."),
  component: CheckoutPage,
});
