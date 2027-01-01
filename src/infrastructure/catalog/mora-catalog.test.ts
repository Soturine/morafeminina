import assert from "node:assert/strict";
import { test } from "node:test";
import { imagesForColor } from "../../domain/catalog/variant-resolution.ts";
import { MoraCatalogRepository, toProducts } from "./mora-catalog.ts";

const option = (id: string, attributes: Record<string, string>, priceCents: string, on = true) => ({
  id,
  attributes,
  priceCents,
  available: on,
});
const piece = (slug: string, extra: object = {}) => ({
  slug,
  name: slug,
  description: "",
  category: "Vestidos",
  department: "Feminino",
  featured: false,
  new: false,
  bestSeller: false,
  options: [option(`${slug}-1`, { tamanho: "M" }, "9990")],
  images: [{ id: `foto-${slug}`, alt: "De frente" }],
  ...extra,
});
const page = (pieces: object[], next = "") => ({ asOf: "2026-12-29T12:00:00Z", pieces, next });

/** Um Mora de mentira que conta quantas vezes foi chamado. */
const shop = (...pages: object[]) => shopResting(0, ...pages);

function shopResting(rest: number, ...pages: object[]) {
  const asked: string[] = [];
  let down = false;
  let clock = 0;
  const repository = new MoraCatalogRepository("https://mora.example/", {
    now: () => clock,
    fresh: 60_000,
    rest,
    get: async (url: string) => {
      asked.push(url);
      if (down) throw new Error("sem rede");
      return Response.json(pages[url.includes("after=") ? 1 : 0]);
    },
  });
  return {
    repository,
    asked,
    fall: () => (down = true),
    rise: () => (down = false),
    wait: (ms: number) => (clock += ms),
  };
}

test("só mostra o tamanho e a cor que há na loja, com o preço deles", () => {
  const [dress] = toProducts(
    [
      piece("vestido", {
        new: true,
        options: [
          option("a", { cor: "Azul", tamanho: "P" }, "12000"),
          option("b", { cor: "Azul", tamanho: "G" }, "9000", false),
          option("c", { cor: "Preto", tamanho: "M" }, "15000"),
        ],
      }),
    ],
    "https://mora.example",
  );
  assert.deepEqual(
    dress?.variants.filter((v) => v.active).map((v) => v.attributes),
    [
      { color: "Azul", size: "P" },
      { color: "Preto", size: "M" },
    ],
  );
  assert.equal(dress?.pricing?.currentPriceCents, 12000);
  assert.equal(dress?.pricing?.verified, true);
  assert.equal(dress?.departmentId, "dep-feminino");
  assert.equal(dress?.categoryName, "Vestidos");
  assert.deepEqual(dress?.tags, ["novidade"]);
  assert.equal(dress?.images[0]?.src, "https://mora.example/foto/foto-vestido?w=800");
});

test("a foto segue a cor escolhida, e a que não diz a cor serve para todas", () => {
  const photo = (id: string, color?: string) => ({ id, alt: "", ...(color ? { color } : {}) });
  const [dress] = toProducts(
    [piece("v", { images: [photo("a", "Preto"), photo("b", "Azul"), photo("c")] })],
    "",
  );
  const ids = (color?: string) => imagesForColor(dress?.images ?? [], color).map((i) => i.id);
  assert.deepEqual(ids("Azul"), ["b", "c"]);
  assert.deepEqual(ids("Verde"), ["a", "b", "c"], "sem foto da cor, a cliente vê todas");
  assert.deepEqual(ids(), ["a", "b", "c"]);
});

test("composição e medidas vêm da ficha; ficha vazia, estranha ou ausente não derruba a peça", () => {
  const sheet = (extra: object) => ({
    audience: "women",
    composition: "",
    measuresOf: "garment",
    measures: [],
    ...extra,
  });
  const [full, empty, odd, old] = toProducts(
    [
      piece("cheia", {
        sheet: sheet({
          composition: "100% linho",
          measures: [
            { size: "P", values: { length: 620, bust: 885 } },
            { size: "M", values: { bust: 920 } },
          ],
        }),
      }),
      piece("vazia", { sheet: sheet({}) }),
      piece("estranha", { sheet: sheet({ measuresOf: "alien" }) }),
      piece("antiga"),
    ],
    "",
  );
  assert.equal(full?.composition, "100% linho");
  assert.deepEqual(full?.sizeTable, {
    of: "garment",
    columns: ["Busto", "Comprimento"],
    rows: [
      { size: "P", cells: ["88,5", "62"] },
      { size: "M", cells: ["92", ""] },
    ],
  });
  for (const p of [empty, odd, old]) {
    assert.ok(p, "a peça continua no site");
    assert.equal(p.sizeTable, undefined);
    assert.equal(p.composition, undefined);
  }
});

test("peça esgotada, sem foto ou com dado estranho não derruba nem aparece", () => {
  const list = toProducts(
    [
      piece("sumiu", { options: [option("a", {}, "1000", false)] }),
      piece("sem-foto", { images: [] }),
      { slug: "quebrada" },
      piece("boa", { department: "", category: "Infantil" }),
      piece("solta", { department: "Papelaria", category: "Cadernos" }),
    ],
    "",
  );
  assert.deepEqual(
    list.map((p) => [p.slug, p.departmentId]),
    [
      ["boa", "dep-infantil"],
      ["solta", undefined],
    ],
  );
});

test("lê todas as páginas, guarda por um minuto e não guarda erro", async () => {
  const s = shop(
    page([piece("um", { new: true })], "9.um"),
    page([piece("dois", { bestSeller: true })]),
  );
  assert.equal((await s.repository.listProducts()).length, 2);
  assert.deepEqual(s.asked, [
    "https://mora.example/catalogo.json",
    "https://mora.example/catalogo.json?after=9.um",
  ]);
  const slugs = async (list: Promise<{ slug: string }[]>) => (await list).map((p) => p.slug);
  assert.deepEqual(await slugs(s.repository.listNewProducts()), ["um"]);
  assert.deepEqual(await slugs(s.repository.listBestSellers()), ["dois"]);
  assert.equal((await s.repository.getProductBySlug("dois"))?.slug, "dois");
  assert.equal(await s.repository.getProductBySlug("sumiu"), null);
  assert.equal(s.asked.length, 2, "tudo saiu da mesma leitura");
  s.wait(61_000);
  s.fall();
  await assert.rejects(s.repository.listProducts(), "sem o Mora, nunca inventa peça de exemplo");
  s.rise();
  assert.equal((await s.repository.listProducts()).length, 2, "volta sozinho");
});

test("departamento só existe com peça, e a busca perdoa acento", async () => {
  const s = shop(page([piece("Calça"), piece("Body", { department: "Bebê", category: "Bodies" })]));
  assert.deepEqual(
    (await s.repository.listDepartments()).map((d) => d.slug),
    ["feminino", "bebe"],
  );
  assert.equal((await s.repository.listProducts({ search: "calca" })).length, 1);
  assert.equal((await s.repository.listProducts({ departmentSlug: "bebe" })).length, 1);
});

test("depois de uma falha, o servidor descansa um pouco e volta a perguntar", async () => {
  const mora = shopResting(3_000, page([piece("vestido")]));
  mora.fall();
  await assert.rejects(mora.repository.listProducts());
  await assert.rejects(mora.repository.listProducts());
  assert.equal(mora.asked.length, 1);
  mora.rise();
  mora.wait(3_001);
  assert.equal((await mora.repository.listProducts()).length, 1);
});
