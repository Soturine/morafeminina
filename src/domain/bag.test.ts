import assert from "node:assert/strict";
import { test } from "node:test";
import {
  addItem,
  bagMessage,
  countItems,
  readBag,
  setQuantity,
  totalCents,
  type BagItem,
} from "./bag.ts";

const dress: BagItem = {
  slug: "vestido",
  name: "Vestido azul",
  size: "M",
  color: "",
  quantity: 1,
  priceCents: 15990,
};

test("a mesma peça no mesmo tamanho soma; em outro tamanho é outra linha", () => {
  let bag = addItem([], dress);
  bag = addItem(bag, dress);
  bag = addItem(bag, { ...dress, size: "G" });
  assert.equal(bag.length, 2);
  assert.equal(countItems(bag), 3);
  assert.equal(totalCents(bag), 3 * 15990);
});

test("quantidade zero tira a peça e nunca passa do limite", () => {
  assert.deepEqual(setQuantity([dress], dress, 0), []);
  assert.equal(setQuantity([dress], dress, 50)[0]?.quantity, 9);
});

test("sem o preço de uma peça não há total pela metade", () => {
  const { priceCents: _, ...unpriced } = dress;
  assert.equal(totalCents([dress, { ...unpriced, slug: "outra" }]), undefined);
  assert.equal(totalCents([]), undefined);
});

test("a mensagem diz tudo o que a loja precisa saber", () => {
  const text = bagMessage([dress, { ...dress, name: "Saia", size: "" }], "retirar", " Ana ");
  assert.match(text, /Meu nome é Ana\./);
  assert.match(text, /• 1x Vestido azul \(tamanho M\)/);
  assert.match(text, /• 1x Saia \(não sei o tamanho, me ajude\)/);
  assert.match(text, /buscar na loja/);
  assert.match(bagMessage([dress], "entrega"), /entrega/);
});

test("sacola estragada no aparelho começa vazia, sem quebrar o site", () => {
  for (const raw of [null, "", "{", "3", '{"a":1}', "[null,{}]"])
    assert.deepEqual(readBag(raw), []);
  assert.deepEqual(readBag(JSON.stringify([dress])), [dress]);
  assert.equal(readBag('[{"slug":"a","name":"A","quantity":-4}]')[0]?.quantity, 1);
});
