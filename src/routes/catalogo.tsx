import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { CatalogPage } from "@/components/store/catalog-page";
import { pageMeta } from "@/lib/page-meta";
export const Route = createFileRoute("/catalogo")({
  validateSearch: z.object({
    q: z.string().default("").catch(""),
    sort: z.string().default("destaques").catch("destaques"),
  }),
  head: () => pageMeta("Catálogo", "Explore os produtos GJoias."),
  component: Catalog,
});
function Catalog() {
  const { q, sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <CatalogPage
      query={q}
      sort={sort}
      onChange={(query, order) =>
        void navigate({ search: { q: query, sort: order }, replace: true })
      }
    />
  );
}
