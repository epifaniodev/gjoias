import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { CatalogPage } from "@/components/store/catalog-page";
import { pageMeta } from "@/lib/page-meta";
export const Route = createFileRoute("/categoria/$categoria")({
  validateSearch: z.object({
    q: z.string().default("").catch(""),
    sort: z.string().default("destaques").catch("destaques"),
  }),
  head: ({ params }) => pageMeta(params.categoria, "Seleção GJoias por categoria."),
  component: Category,
});
function Category() {
  const { categoria } = Route.useParams();
  const { q, sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <CatalogPage
      category={categoria}
      query={q}
      sort={sort}
      onChange={(query, order) =>
        void navigate({ search: { q: query, sort: order }, replace: true })
      }
    />
  );
}
