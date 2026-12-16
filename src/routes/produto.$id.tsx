import { createFileRoute, notFound } from "@tanstack/react-router";
import { products } from "@/data/products";
import { ProductPage } from "@/components/store/product-page";
import { pageMeta } from "@/lib/page-meta";
export const Route = createFileRoute("/produto/$id")({
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => pageMeta(loaderData?.name ?? "Produto", "Conheça os produtos GJoias."),
  component: Product,
  errorComponent: () => <p>Não foi possível abrir este produto.</p>,
  notFoundComponent: () => <p>Produto não encontrado.</p>,
});
function Product() {
  const product = Route.useLoaderData();
  return <ProductPage product={product} />;
}
