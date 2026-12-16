import { createFileRoute } from "@tanstack/react-router";

import { Storefront } from "@/components/store/storefront";

export const Route = createFileRoute("/")({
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
  component: Storefront,
});
