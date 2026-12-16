import { createFileRoute } from "@tanstack/react-router";
import { FavoritesPage } from "@/components/store/favorites-page";
import { pageMeta } from "@/lib/page-meta";
export const Route = createFileRoute("/favoritos")({
  head: () => pageMeta("Meus Favoritos", "Sua seleção de favoritos GJoias."),
  component: FavoritesPage,
});
