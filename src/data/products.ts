import heroAsset from "@/assets/presente-de-natal.webp.asset.json";
import logoAsset from "@/assets/gjoias-natal-logo.webp.asset.json";
import kitCruzPlacasAsset from "@/assets/products/kit-cordoes-cruz-placas.webp.asset.json";
import relogiosDuoVerdeAsset from "@/assets/products/relogios-duo-verde.webp.asset.json";
import relogiosDuoClassicoAsset from "@/assets/products/relogios-duo-classico.webp.asset.json";
import kitCordoesFeAsset from "@/assets/products/kit-cordoes-fe.webp.asset.json";
import kitCordoesMedalhasAsset from "@/assets/products/kit-cordoes-medalhas.webp.asset.json";
import colecaoPremiumAsset from "@/assets/products/colecao-pingentes-premium.webp.asset.json";
import kitEssencialAsset from "@/assets/products/kit-essencial-gjoias.webp.asset.json";
import kitAuraAsset from "@/assets/products/kit-cordoes-aura.webp.asset.json";
import kitBrancoGoldAsset from "@/assets/products/kit-cordoes-branco-gold.webp.asset.json";
import kitSaoBentoAsset from "@/assets/products/kit-medalhas-sao-bento.webp.asset.json";
import kitDuasCruzesAsset from "@/assets/products/kit-duas-cruzes.webp.asset.json";

export const heroImageUrl = heroAsset.url;
export const logoImageUrl = logoAsset.url;

export const categoryFilters = ["Todos", "Cordões", "Pingentes", "Relógios", "Kits"] as const;

export type CategoryFilter = (typeof categoryFilters)[number];
export type ProductCategory = Exclude<CategoryFilter, "Todos">;

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  detail: string;
  price: number;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export const products: Product[] = [
  {
    id: "kit-cruz-placas",
    name: "Kit Cordões Cruz e Placas",
    category: "Kits",
    detail: "Seleção com 6 peças",
    price: 349.9,
    image: kitCruzPlacasAsset.url,
    alt: "Kit de cordões dourados com crucifixos e placas em estojo vermelho",
    width: 960,
    height: 1280,
  },
  {
    id: "relogios-duo-verde",
    name: "Relógios Duo Verde",
    category: "Relógios",
    detail: "Dois modelos na foto",
    price: 459.9,
    image: relogiosDuoVerdeAsset.url,
    alt: "Dois relógios com mostrador verde, um prateado e um dourado",
    width: 960,
    height: 1280,
  },
  {
    id: "relogios-duo-classico",
    name: "Relógios Duo Clássico",
    category: "Relógios",
    detail: "Dois modelos na foto",
    price: 429.9,
    image: relogiosDuoClassicoAsset.url,
    alt: "Dois relógios dourados clássicos com mostradores claro e escuro",
    width: 960,
    height: 1280,
  },
  {
    id: "colecao-fe",
    name: "Coleção Fé",
    category: "Pingentes",
    detail: "Cordões com pingentes",
    price: 379.9,
    image: kitCordoesFeAsset.url,
    alt: "Coleção de cordões dourados com pingentes religiosos em estojo vermelho",
    width: 960,
    height: 1280,
  },
  {
    id: "colecao-medalhas",
    name: "Coleção Medalhas",
    category: "Pingentes",
    detail: "Cordões com medalhas",
    price: 389.9,
    image: kitCordoesMedalhasAsset.url,
    alt: "Coleção de cordões dourados com medalhas e cruzes em estojo vermelho",
    width: 960,
    height: 1280,
  },
  {
    id: "colecao-premium",
    name: "Coleção Premium de Pingentes",
    category: "Pingentes",
    detail: "Seleção para presentear",
    price: 529.9,
    image: colecaoPremiumAsset.url,
    alt: "Mostruário de cordões dourados com diferentes pingentes",
    width: 960,
    height: 1280,
  },
  {
    id: "kit-essencial",
    name: "Kit Essencial GJoias",
    category: "Kits",
    detail: "Seleção essencial",
    price: 319.9,
    image: kitEssencialAsset.url,
    alt: "Pessoa organizando kits de cordões dourados GJoias",
    width: 720,
    height: 1280,
  },
  {
    id: "kit-aura",
    name: "Kit Cordões Aura",
    category: "Kits",
    detail: "Seleção com 5 peças",
    price: 399.9,
    image: kitAuraAsset.url,
    alt: "Kit de cordões dourados com medalhas e cruzes em estojo vermelho",
    width: 960,
    height: 1280,
  },
  {
    id: "selecao-branco-gold",
    name: "Seleção Branco Gold",
    category: "Cordões",
    detail: "Cordões e pulseiras",
    price: 289.9,
    image: kitBrancoGoldAsset.url,
    alt: "Seleção de cordões e pulseiras dourados em estojo branco",
    width: 960,
    height: 1280,
  },
  {
    id: "selecao-sao-bento",
    name: "Seleção São Bento",
    category: "Cordões",
    detail: "Cordões com medalhas",
    price: 299.9,
    image: kitSaoBentoAsset.url,
    alt: "Cordões dourados com medalhas em estojo branco",
    width: 960,
    height: 1280,
  },
  {
    id: "selecao-duas-cruzes",
    name: "Seleção Duas Cruzes",
    category: "Cordões",
    detail: "Cordões e pulseiras",
    price: 279.9,
    image: kitDuasCruzesAsset.url,
    alt: "Conjunto de cordões com cruzes e pulseiras douradas em estojo branco",
    width: 960,
    height: 1280,
  },
];

export const categoryCards = [
  {
    name: "Cordões" as const,
    image: kitBrancoGoldAsset.url,
    alt: "Seleção de cordões dourados em estojo branco",
  },
  {
    name: "Pingentes" as const,
    image: colecaoPremiumAsset.url,
    alt: "Mostruário de cordões com pingentes dourados",
  },
  {
    name: "Relógios" as const,
    image: relogiosDuoVerdeAsset.url,
    alt: "Relógios com mostrador verde em versões prateada e dourada",
  },
  {
    name: "Kits" as const,
    image: kitCruzPlacasAsset.url,
    alt: "Kit de cordões com cruzes e placas em estojo vermelho",
  },
];
