import type { BagItem } from "@/domain/bag";
import type { ProductView } from "@/features/catalog/view-model";

/** Preço da opção escolhida; sem escolher tudo, só vale quando é um preço só. */
export function priceOf(product: ProductView, size = "", color = ""): number | undefined {
  const prices = new Set(
    product.options
      .filter((o) => (!size || o.size === size) && (!color || o.color === color))
      .map((o) => o.priceCents ?? product.priceCents),
  );
  return prices.size > 1 ? undefined : (prices.values().next().value ?? product.priceCents);
}

export function toBagItem(product: ProductView, size = "", color = ""): BagItem {
  const priceCents = priceOf(product, size, color);
  return {
    slug: product.slug,
    name: product.name,
    size,
    color: color || (product.colors.length === 1 ? (product.colors[0] ?? "") : ""),
    quantity: 1,
    ...(product.image ? { image: product.image } : {}),
    ...(product.imageFocus ? { focus: product.imageFocus } : {}),
    ...(priceCents !== undefined ? { priceCents } : {}),
  };
}
