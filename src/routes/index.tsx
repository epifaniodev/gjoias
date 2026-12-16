import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { categoryFilters } from "@/data/products";

import { Storefront } from "@/components/store/storefront";

export const Route = createFileRoute("/")({
  validateSearch: z.object({
    q: z.string().default("").catch(""),
    categoria: z.string().default("Todos").catch("Todos"),
  }),
  head: () => ({
    meta: [
      { title: "GJoias | Presentes que ficam para sempre" },
      {
        name: "description",
        content:
          "Encontre cordões, pingentes, relógios e kits para presentear neste Natal. Descubra a seleção GJoias e surpreenda com estilo e significado.",
      },
      { property: "og:title", content: "GJoias | Presentes que ficam para sempre" },
      {
        property: "og:description",
        content:
          "A seleção de Natal GJoias para surpreender quem você ama com estilo, significado e muito brilho.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});
function Home() {
  const { q, categoria } = Route.useSearch();
  const navigate = Route.useNavigate();
  const category = categoryFilters.find((item) => item === categoria) ?? "Todos";
  return (
    <Storefront
      query={q}
      category={category}
      onFilterChange={(query, nextCategory) =>
        void navigate({
          search: { q: query, categoria: nextCategory },
          replace: true,
          resetScroll: false,
        })
      }
    />
  );
}
