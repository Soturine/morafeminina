/**
 * Catálogo lido do estoque da loja, no Mora Core.
 *
 * O Mora diz quais peças estão publicadas, quais opções existem e se há ou não.
 * Peça esgotada sai do site e volta sozinha quando a loja recebe mais. Se o Mora
 * não responder, o erro aparece: peça de exemplo nunca entra no lugar.
 */
import { z } from "zod";
import type {
  CatalogRepository,
  CategoryListOptions,
  FeaturedProductsOptions,
  NewProductsOptions,
} from "@/domain/catalog/repository";
import type {
  CatalogFilters,
  Category,
  Product,
  ProductVariant,
  SizeTable,
} from "@/domain/catalog/types";
import { categoryId, departmentBySlug, departments, slugify } from "./taxonomy.ts";

const sheetSchema = z.object({
  composition: z.string(),
  measuresOf: z.enum(["garment", "body"]),
  measures: z.array(z.object({ size: z.string().min(1), values: z.record(z.number()) })),
});

const pieceSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  description: z.string(),
  category: z.string(),
  department: z.string(),
  featured: z.boolean(),
  new: z.boolean(),
  bestSeller: z.boolean(),
  options: z.array(
    z.object({
      id: z.string().min(1),
      attributes: z.record(z.string()),
      priceCents: z.string().regex(/^\d+$/),
      available: z.boolean(),
    }),
  ),
  images: z.array(
    z.object({ id: z.string().min(1), alt: z.string(), color: z.string().default("") }),
  ),
  // Ficha que não deu para ler some sozinha; a peça continua à venda.
  sheet: sheetSchema.optional().catch(undefined),
});

const pageSchema = z.object({ pieces: z.array(z.unknown()), next: z.string() });

/** Nomes do Mora para os que este site usa; qualquer outro atributo passa como está. */
const ATTRIBUTES: Record<string, string> = { cor: "color", tamanho: "size", modelo: "model" };

/** Medidas que o Mora conhece, na ordem da tabela. */
const MEASURES: Record<string, string> = {
  bust: "Busto",
  waist: "Cintura",
  hip: "Quadril",
  length: "Comprimento",
  sleeve: "Manga",
  shoulder: "Ombro",
  inseam: "Entrepernas",
  foot: "Pé",
};

/** O Mora guarda milímetros; a página mostra centímetros. */
function sizeTable(sheet: z.infer<typeof sheetSchema>): SizeTable | undefined {
  const used = Object.keys(MEASURES).filter((m) =>
    sheet.measures.some((row) => (row.values[m] ?? 0) > 0),
  );
  if (used.length === 0) return undefined;
  return {
    of: sheet.measuresOf,
    columns: used.map((m) => MEASURES[m] ?? m),
    rows: sheet.measures.map(({ size, values }) => ({
      size,
      cells: used.map((m) => (values[m] ? (values[m] / 10).toLocaleString("pt-BR") : "")),
    })),
  };
}

/** Peça com dado estranho fica de fora sem derrubar as outras. */
export function toProducts(pieces: unknown[], base: string): Product[] {
  return pieces.flatMap((raw) => {
    const read = pieceSchema.safeParse(raw);
    if (!read.success) return [];
    const piece = read.data;
    const variants: ProductVariant[] = piece.options.map((o) => ({
      id: o.id,
      active: o.available,
      attributes: Object.fromEntries(
        Object.entries(o.attributes).map(([key, value]) => [ATTRIBUTES[key] ?? key, value]),
      ),
      pricing: { currentPriceCents: Number(o.priceCents), currency: "BRL", verified: true },
      availability: o.available ? "in_stock" : "out_of_stock",
    }));
    const prices = variants.flatMap((v) => (v.active ? [v.pricing?.currentPriceCents ?? 0] : []));
    if (prices.length === 0 || piece.images.length === 0) return [];

    // A loja pode organizar por "Feminino > Vestidos" ou ter só "Infantil".
    const department =
      departmentBySlug(slugify(piece.department)) ?? departmentBySlug(slugify(piece.category));
    const product: Product = {
      id: piece.slug,
      slug: piece.slug,
      name: piece.name,
      images: piece.images.map((image, position) => ({
        id: image.id,
        src: `${base}/foto/${image.id}?w=800`,
        srcLarge: `${base}/foto/${image.id}`,
        alt: image.alt || piece.name,
        position,
        ...(image.color ? { color: image.color } : {}),
      })),
      variants,
      pricing: { currentPriceCents: Math.min(...prices), currency: "BRL", verified: true },
      dataStatus: "verified",
      publishStatus: "published",
      featured: piece.featured,
      tags: [...(piece.new ? ["novidade"] : []), ...(piece.bestSeller ? ["mais-vendida"] : [])],
    };
    if (piece.description) product.description = piece.description;
    if (piece.sheet?.composition) product.composition = piece.sheet.composition;
    const table = piece.sheet && sizeTable(piece.sheet);
    if (table) product.sizeTable = table;
    if (department) product.departmentId = department.id;
    if (piece.category) {
      product.categoryName = piece.category;
      product.categoryId = categoryId(department?.id ?? "geral", piece.category);
    }
    return [product];
  });
}

const ON_SERVER = typeof window === "undefined";
/** O servidor atende todo mundo: guarda pouco, para a peça vendida sair logo do site. */
const FRESH_MS = ON_SERVER ? 10_000 : 60_000;
/** No servidor a espera é menor: ele segura a página inteira, o navegador só as peças. */
const WAIT_MS = ON_SERVER ? 4_000 : 8_000;
/** Logo depois de uma falha, o servidor responde na hora em vez de esperar de novo. */
const REST_MS = 3_000;
/** Uma loja com 4.000 peças publicadas já não cabe em uma vitrine só. */
const MAX_PAGES = 20;

const plain = (value: string) => slugify(value).replaceAll("-", " ");

type Options = {
  get?: (url: string, init: RequestInit) => Promise<Response>;
  now?: () => number;
  fresh?: number;
  rest?: number;
};

export class MoraCatalogRepository implements CatalogRepository {
  readonly #base: string;
  readonly #get: NonNullable<Options["get"]>;
  readonly #now: () => number;
  readonly #fresh: number;
  readonly #rest: number;
  #kept: { until: number; list: Promise<Product[]> } | null = null;

  constructor(
    address: string,
    {
      get = (...a) => fetch(...a),
      now = Date.now,
      fresh = FRESH_MS,
      rest = ON_SERVER ? REST_MS : 0,
    }: Options = {},
  ) {
    this.#base = address.replace(/\/+$/, "");
    this.#get = get;
    this.#now = now;
    this.#fresh = fresh;
    this.#rest = rest;
  }

  async #read(): Promise<Product[]> {
    const all: Product[] = [];
    let next = "";
    for (let page = 0; page < MAX_PAGES; page++) {
      const url = `${this.#base}/catalogo.json${next ? `?after=${encodeURIComponent(next)}` : ""}`;
      const answer = await this.#get(url, { signal: AbortSignal.timeout(WAIT_MS) });
      if (!answer.ok) throw new Error(`O catálogo da loja respondeu ${answer.status}.`);
      const read = pageSchema.parse(await answer.json());
      all.push(...toProducts(read.pieces, this.#base));
      if (!read.next) break;
      next = read.next;
    }
    return all;
  }

  /** Uma leitura serve a página inteira; a que falhou só vale pelo descanso do servidor. */
  #all(): Promise<Product[]> {
    if (this.#kept && this.#kept.until > this.#now()) return this.#kept.list;
    const kept = { until: this.#now() + this.#fresh, list: this.#read() };
    this.#kept = kept;
    kept.list.catch(() => {
      kept.until = this.#now() + this.#rest;
    });
    return kept.list;
  }

  async getProductBySlug(slug: string): Promise<Product | null> {
    return (await this.#all()).find((p) => p.slug === slug) ?? null;
  }

  async getProductById(id: string): Promise<Product | null> {
    return this.getProductBySlug(id);
  }

  async listProducts(filters: CatalogFilters = {}): Promise<Product[]> {
    const department = filters.departmentSlug ? departmentBySlug(filters.departmentSlug) : null;
    if (filters.departmentSlug && !department) return [];
    const words = plain(filters.search ?? "");
    const list = (await this.#all()).filter(
      (p) =>
        (!department || p.departmentId === department.id) &&
        (!filters.categoryId || p.categoryId === filters.categoryId) &&
        (!filters.tag || (p.tags ?? []).includes(filters.tag)) &&
        plain(`${p.name} ${p.categoryName ?? ""}`).includes(words),
    );
    return list.slice(0, filters.limit ?? list.length);
  }

  async listCategories(options: CategoryListOptions = {}): Promise<Category[]> {
    const found = new Map<string, Category>();
    for (const p of await this.#all()) {
      if (!p.categoryId || !p.categoryName || found.has(p.categoryId)) continue;
      found.set(p.categoryId, {
        id: p.categoryId,
        slug: slugify(p.categoryName),
        name: p.categoryName,
        ...(p.departmentId ? { parentId: p.departmentId } : {}),
        sortOrder: found.size,
        active: true,
        visibleOnWebsite: true,
      });
    }
    return [...found.values()].filter((c) => !options.parentId || c.parentId === options.parentId);
  }

  async listDepartments(): Promise<Category[]> {
    const used = new Set((await this.#all()).map((p) => p.departmentId));
    return departments.filter((d) => used.has(d.id)).sort((a, b) => a.sortOrder - b.sortOrder);
  }

  /** O Mora manda da mais nova para a mais antiga e diz quais ainda são novidade. */
  async listNewProducts(options: NewProductsOptions = {}): Promise<Product[]> {
    return this.listProducts({ ...options, tag: "novidade" });
  }

  async listFeaturedProducts(options: FeaturedProductsOptions = {}): Promise<Product[]> {
    const all = await this.#all();
    const chosen = all.filter((p) => p.featured);
    return (chosen.length > 0 ? chosen : all).slice(0, options.limit ?? 4);
  }

  /** Conta de venda de verdade, feita no Mora. Sem venda que baste, a lista vem vazia. */
  async listBestSellers(options: FeaturedProductsOptions = {}): Promise<Product[]> {
    return this.listProducts({ ...options, tag: "mais-vendida" });
  }
}
