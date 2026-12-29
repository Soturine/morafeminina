import type { BagItem } from "@/domain/bag";
import type { ProductView } from "@/features/catalog/view-model";

export function toBagItem(product: ProductView, size = "", color = ""): BagItem {
  return {
    slug: product.slug,
    name: product.name,
    size,
    color: color || (product.colors.length === 1 ? (product.colors[0] ?? "") : ""),
    quantity: 1,
    ...(product.image ? { image: product.image } : {}),
    ...(product.imageFocus ? { focus: product.imageFocus } : {}),
    ...(product.priceCents !== undefined ? { priceCents: product.priceCents } : {}),
  };
}
