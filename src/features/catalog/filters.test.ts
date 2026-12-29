import assert from "node:assert/strict";
import { test } from "node:test";
import { applyFilters, readFilters, sortSizes } from "./filters.ts";

const piece = (over: object) => ({
  id: "x",
  slug: "x",
  name: "Peça",
  imageAlt: "",
  priceVerified: false,
  sizes: [],
  colors: [],
  options: [],
  isNew: false,
  isDemonstration: true,
  ...over,
});
const dress = piece({
  slug: "v",
  name: "Vestido azul",
  categoryName: "Vestidos",
  sizes: ["P", "38"],
  priceValue: 150,
  priceCents: 15000,
});
const babyDress = piece({
  slug: "b",
  name: "Vestido infantil",
  categoryName: "Vestidos",
  departmentName: "Infantil",
  isNew: true,
  priceValue: 90,
  priceCents: 9000,
});
const bag = piece({ slug: "s", name: "Bolsa", categoryName: "Bolsas", colors: ["Azul"] });
const all = [dress, babyDress, bag];
const slugs = (filters: object) => applyFilters(all, filters).map((p) => p.slug);

test("a busca perdoa acento, plural, maiúscula e ordem das palavras", () => {
  assert.deepEqual(slugs({ busca: "VESTIDOS infântil" }), ["b"]);
  assert.deepEqual(slugs({ busca: "azul vestido" }), ["v"]);
  assert.deepEqual(slugs({ busca: "azul" }), ["v", "s"]);
});

test("filtros se somam e a peça sem preço não entra em faixa de preço", () => {
  assert.deepEqual(slugs({ tipo: "Vestidos", preco: "100-200" }), ["v"]);
  assert.deepEqual(slugs({ preco: "ate-100" }), ["b"]);
  assert.deepEqual(slugs({ tamanho: "38" }), ["v"]);
});

test("ordena por preço e deixa a peça sem preço no fim", () => {
  assert.deepEqual(slugs({ ordem: "menor-preco" }), ["b", "v", "s"]);
  assert.deepEqual(slugs({ ordem: "maior-preco" }), ["v", "b", "s"]);
  assert.deepEqual(slugs({}), ["b", "v", "s"]);
});

test("o endereço da página só traz o que é filtro", () => {
  assert.deepEqual(
    readFilters({ tamanho: 38, busca: "  saia ", outro: "x", cor: ["a"], tipo: "" }),
    {
      busca: "saia",
      tamanho: "38",
    },
  );
});

test("tamanhos saem na ordem que se fala na loja", () => {
  assert.deepEqual(sortSizes(["GG", "38", "P", "36", "G", "M", "P"]), [
    "P",
    "M",
    "G",
    "GG",
    "36",
    "38",
  ]);
});
