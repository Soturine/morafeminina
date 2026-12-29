/**
 * Filtros guardados no endereço da página: voltar da peça mantém a escolha, e
 * o link pode ser mandado para outra pessoa.
 */
import type { ProductView } from "./view-model";

export type Filters = {
  busca?: string;
  tipo?: string;
  tamanho?: string;
  cor?: string;
  preco?: string;
  ordem?: string;
};

export const FILTER_KEYS = ["tipo", "tamanho", "cor", "preco"] as const;

export const PRICES = [
  { id: "ate-100", label: "Até R$ 100", min: 0, max: 100 },
  { id: "100-200", label: "De R$ 100 a R$ 200", min: 100, max: 200 },
  { id: "200-mais", label: "Mais de R$ 200", min: 200, max: Infinity },
] as const;

export const ORDERS = [
  { id: "", label: "Mais recentes" },
  { id: "menor-preco", label: "Menor preço" },
  { id: "maior-preco", label: "Maior preço" },
] as const;

const KEYS = ["busca", ...FILTER_KEYS, "ordem"] as const;

/** O que vier no endereço vira texto curto; o resto é ignorado. */
export function readFilters(search: Record<string, unknown>): Filters {
  const filters: Filters = {};
  for (const key of KEYS) {
    const value = search[key];
    if (typeof value === "string" || typeof value === "number") {
      const text = String(value).trim().slice(0, 60);
      if (text) filters[key] = text;
    }
  }
  return filters;
}

export function plain(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/** "vestidos" acha "vestido"; a ordem das palavras não importa. */
function hasWords(product: ProductView, words: string): boolean {
  const text = plain(
    `${product.name} ${product.categoryName ?? ""} ${product.departmentName ?? ""} ${product.colors.join(" ")}`,
  );
  return plain(words)
    .split(/\s+/)
    .every((word) => text.includes(word.length > 3 ? word.replace(/s$/, "") : word));
}

export function applyFilters(products: ProductView[], filters: Filters): ProductView[] {
  const price = PRICES.find((p) => p.id === filters.preco);
  const list = products.filter(
    (p) =>
      (!filters.busca || hasWords(p, filters.busca)) &&
      (!filters.tipo || p.categoryName === filters.tipo) &&
      (!filters.tamanho || p.sizes.includes(filters.tamanho)) &&
      (!filters.cor || p.colors.includes(filters.cor)) &&
      (!price ||
        (p.priceValue !== undefined && p.priceValue >= price.min && p.priceValue < price.max)),
  );
  const cents = (p: ProductView, missing: number) => p.priceCents ?? missing;
  if (filters.ordem === "menor-preco") {
    return list.sort((a, b) => cents(a, Infinity) - cents(b, Infinity));
  }
  if (filters.ordem === "maior-preco") return list.sort((a, b) => cents(b, -1) - cents(a, -1));
  return list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
}

const LETTERS = ["RN", "PP", "P", "M", "G", "GG", "XG"];

export function sortSizes(sizes: string[]): string[] {
  const rank = (size: string) => {
    const letter = LETTERS.indexOf(size);
    return letter === -1 ? 100 + (Number.parseFloat(size) || 0) : letter;
  };
  return [...new Set(sizes)].sort((a, b) => rank(a) - rank(b));
}
