/**
 * Adaptação domínio → apresentação.
 *
 * A UI não formata preço nem interpreta variantes sozinha: tudo passa por
 * aqui, então regras como "preço não verificado" ficam em um lugar só.
 */
import { formatCents, fromCents } from "@/domain/catalog/money";
import type { Product } from "@/domain/catalog/types";
import {
  categoryName as lookupCategoryName,
  departmentName as lookupDepartmentName,
} from "@/infrastructure/catalog/static-catalog-repository";
import { connected } from "./source";

export const PRICE_DISCLAIMER = connected
  ? "Preços e tamanhos do estoque da loja. Outra pessoa pode levar antes: a loja confirma e separa pelo WhatsApp."
  : "Site em demonstração: preços, tamanhos e parte das fotos são exemplos. A loja confirma tudo pelo WhatsApp.";

export type ProductView = {
  id: string;
  slug: string;
  name: string;
  categoryName?: string;
  departmentName?: string;
  image?: string;
  imageFocus?: string;
  imageAlt: string;
  /** Valor em reais — usado apenas por filtros de faixa de preço. */
  priceValue?: number;
  priceLabel?: string;
  priceCents?: number;
  /** Só com preço confirmado pela loja: desconto de exemplo seria propaganda falsa. */
  originalPriceLabel?: string;
  priceVerified: boolean;
  sizes: string[];
  colors: string[];
  /** Combinações que existem de verdade; vazio quando a loja só informou as listas. */
  options: { size: string; color: string; priceCents?: number }[];
  ageLabel?: string;
  isNew: boolean;
  isDemonstration: boolean;
};

function uniqueAttribute(product: Product, key: "size" | "color"): string[] {
  const values: string[] = [];
  for (const variant of product.variants) {
    if (!variant.active) continue;
    const value = variant.attributes[key];
    if (value && !values.includes(value)) values.push(value);
  }
  return values;
}

export function toProductView(product: Product): ProductView {
  const primary = product.images[0];
  const pricing = product.pricing;
  const current = pricing?.currentPriceCents;
  const original = pricing?.originalPriceCents;

  const view: ProductView = {
    id: product.id,
    slug: product.slug,
    name: product.name,
    imageAlt: primary?.alt ?? product.name,
    priceVerified: pricing?.verified ?? false,
    sizes: uniqueAttribute(product, "size"),
    colors: uniqueAttribute(product, "color"),
    options: product.variants
      .filter((v) => v.active)
      .map((v) => ({
        size: v.attributes.size ?? "",
        color: v.attributes.color ?? "",
        ...(v.pricing?.currentPriceCents !== undefined
          ? { priceCents: v.pricing.currentPriceCents }
          : {}),
      })),
    isNew: (product.tags ?? []).includes("novidade"),
    isDemonstration: product.dataStatus === "demonstration",
  };

  const categoryName = product.categoryName ?? lookupCategoryName(product.categoryId);
  if (categoryName) view.categoryName = categoryName;
  const departmentName = lookupDepartmentName(product.departmentId);
  if (departmentName) view.departmentName = departmentName;

  if (primary) {
    view.image = primary.src;
    if (primary.focus) view.imageFocus = primary.focus;
  }
  if (product.ageRange?.label) view.ageLabel = product.ageRange.label;

  if (current !== undefined) {
    view.priceValue = fromCents(current);
    const varies = view.options.some((o) => o.priceCents !== undefined && o.priceCents > current);
    view.priceLabel = `${varies ? "A partir de " : ""}${formatCents(current)}`;
    view.priceCents = current;
    if (pricing?.verified && original !== undefined && original > current) {
      view.originalPriceLabel = formatCents(original);
    }
  }

  return view;
}

export function toProductViews(products: Product[]): ProductView[] {
  return products.map(toProductView);
}
