/**
 * Sacola de interesse: a cliente junta as peças aqui e manda tudo em uma
 * mensagem de WhatsApp. Não há pagamento pelo site.
 */
export type BagItem = {
  slug: string;
  name: string;
  image?: string;
  /** Parte da foto que não pode ser cortada. */
  focus?: string;
  /** Tamanho que a cliente usa. Vazio = "me ajude a escolher". */
  size: string;
  color: string;
  quantity: number;
  priceCents?: number;
};

export type Delivery = "retirar" | "entrega";

export const MAX_EACH = 9;

const same = (a: BagItem, b: BagItem) =>
  a.slug === b.slug && a.size === b.size && a.color === b.color;

/** Mesma peça, tamanho e cor somam na mesma linha. */
export function addItem(bag: BagItem[], item: BagItem): BagItem[] {
  if (!bag.some((b) => same(b, item))) return [...bag, item];
  return bag.map((b) =>
    same(b, item) ? { ...b, quantity: Math.min(MAX_EACH, b.quantity + item.quantity) } : b,
  );
}

/** Quantidade zero tira a peça da sacola. */
export function setQuantity(bag: BagItem[], item: BagItem, quantity: number): BagItem[] {
  if (quantity < 1) return bag.filter((b) => !same(b, item));
  return bag.map((b) => (same(b, item) ? { ...b, quantity: Math.min(MAX_EACH, quantity) } : b));
}

export const countItems = (bag: BagItem[]) => bag.reduce((n, b) => n + b.quantity, 0);

/** Soma só quando toda peça tem preço: um total pela metade enganaria. */
export function totalCents(bag: BagItem[]): number | undefined {
  if (bag.length === 0 || bag.some((b) => b.priceCents === undefined)) return undefined;
  return bag.reduce((n, b) => n + (b.priceCents ?? 0) * b.quantity, 0);
}

/** Uma linha por peça, do jeito que alguém escreveria. */
export function describeItem(item: BagItem): string {
  const details = [
    item.size ? `tamanho ${item.size}` : "não sei o tamanho, me ajude",
    item.color ? `cor ${item.color}` : "",
  ].filter(Boolean);
  return `${item.quantity}x ${item.name} (${details.join(", ")})`;
}

export function bagMessage(bag: BagItem[], delivery: Delivery, name = ""): string {
  const who = name.trim() ? ` Meu nome é ${name.trim()}.` : "";
  const how =
    delivery === "retirar"
      ? "Quero buscar na loja."
      : "Quero saber sobre a entrega no meu endereço.";
  return [
    `Olá!${who} Escolhi estas peças no site da Mora Moda:`,
    "",
    ...bag.map((item) => `• ${describeItem(item)}`),
    "",
    `${how} Vocês têm essas peças? Qual é o preço?`,
  ].join("\n");
}

/** O que estava guardado no aparelho pode ser de uma versão antiga ou estar estragado. */
export function readBag(raw: string | null): BagItem[] {
  try {
    const data: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(data)) return [];
    return data.flatMap((x: Partial<BagItem> | null) =>
      x && typeof x.slug === "string" && typeof x.name === "string"
        ? [
            {
              slug: x.slug,
              name: x.name,
              size: typeof x.size === "string" ? x.size : "",
              color: typeof x.color === "string" ? x.color : "",
              quantity: Math.min(MAX_EACH, Math.max(1, Math.trunc(Number(x.quantity)) || 1)),
              ...(typeof x.image === "string" ? { image: x.image } : {}),
              ...(typeof x.focus === "string" ? { focus: x.focus } : {}),
              ...(typeof x.priceCents === "number" ? { priceCents: x.priceCents } : {}),
            },
          ]
        : [],
    );
  } catch {
    return [];
  }
}
