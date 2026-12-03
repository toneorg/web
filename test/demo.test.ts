// A loja fictícia de /demo: o carrinho simulado responde ao loader da tone como a Ajax API da Shopify, e
// o catálogo bate com os ids da Loja `demo` no banco (`pnpm loja-demo --catalogo`, toneorg/tone#34).
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { GET } from "@/app/(site)/demo/cart.js/route";
import { POST } from "@/app/(site)/demo/cart/update.js/route";
import {
  adicionar,
  atualizar,
  COOKIE_CARRINHO,
  comoJson,
  gravarCarrinho,
  lerCarrinho,
  novoCarrinho,
} from "@/demo/carrinho";
import { PRODUTOS, varianteDaDemo } from "@/demo/catalogo";

const REC = "6f1c1f43-2a7e-4c55-9c1b-2d6a8a0b7c11";

describe("catálogo da demo", () => {
  it("tem os ids de produto e Variante do banco", () => {
    expect(PRODUTOS.map((p) => [p.id, p.handle, p.tons.length])).toEqual([
      ["900001", "base-veludo-matte", 20],
      ["900002", "base-longa-duracao", 38],
      ["900003", "base-pele-de-seda", 30],
    ]);
    expect(varianteDaDemo("900002001")?.tom.codigo).toBe("105W");
    expect(varianteDaDemo("900003030")?.tom.codigo).toBe("9N");
    expect(varianteDaDemo("900003031")).toBeUndefined();
  });
});

describe("carrinho simulado", () => {
  it("põe a Variante com `_tone_rec` como o loader manda e grava os atributos", () => {
    const add = adicionar(novoCarrinho(), { items: [{ id: 900001003, quantity: 1, properties: { _tone_rec: REC } }] });
    expect(add.status).toBe(200);
    const json = comoJson(atualizar(add.carrinho, { attributes: { _tone_vid: "visitante-1", _tone_rec: REC } }).carrinho);
    expect(json.item_count).toBe(1);
    expect(json.items[0]).toMatchObject({ id: 900001003, properties: { _tone_rec: REC }, variant_title: "Tom 140Q" });
    expect(json.attributes).toEqual({ _tone_vid: "visitante-1", _tone_rec: REC });
  });

  it("recusa Variante de fora e quantidade inválida com 422, sem mudar o carrinho", () => {
    const c = novoCarrinho();
    expect(adicionar(c, { items: [{ id: 123, quantity: 1 }] })).toMatchObject({ status: 422, carrinho: c });
    expect(adicionar(c, { id: 900001001, quantity: 0 }).status).toBe(422);
    expect(c.items).toHaveLength(0);
  });

  it("soma a mesma Variante com as mesmas propriedades, até 10, e separa a que veio da tone", () => {
    let c = novoCarrinho();
    for (const corpo of [{ id: 900001001 }, { id: 900001001, quantity: 9 }, { id: 900001001, properties: { _tone_rec: REC } }]) {
      c = adicionar(c, corpo).carrinho;
    }
    expect(c.items.map((i) => i.quantity)).toEqual([10, 1]);
  });

  it("sacola cheia dá 422 e não grava nada do pedido", () => {
    let c = novoCarrinho();
    for (let i = 1; i <= 12; i++) c = adicionar(c, { id: 900002000 + i }).carrinho;
    expect(c.items).toHaveLength(12);
    const r = adicionar(c, { items: [{ id: 900001001 }, { id: 900001002 }] });
    expect(r.status).toBe(422);
    expect(r.carrinho).toBe(c);
    expect(c.items).toHaveLength(12);
  });

  it("sobrevive ao cookie: ida e volta, e cookie estragado vira carrinho vazio", () => {
    const c = atualizar(adicionar(novoCarrinho(), { id: 900002005, properties: { _tone_rec: REC } }).carrinho, {
      attributes: { _tone_vid: "v" },
    }).carrinho;
    expect(lerCarrinho(gravarCarrinho(c))).toEqual(c);
    expect(lerCarrinho("{nada").items).toEqual([]);
    expect(lerCarrinho(JSON.stringify({ token: "t", items: [{ id: 1, quantity: 1 }] })).items).toEqual([]);
    expect(lerCarrinho(JSON.stringify({ token: "t", items: [{ id: "900001001", quantity: 1 }] })).items[0]?.id).toBe(900001001);
  });

  it("ignora atributos que não são texto e apaga o que vem vazio", () => {
    const c = atualizar(novoCarrinho(), { attributes: { _tone_vid: "v", n: 1, grande: "x".repeat(500) } }).carrinho;
    expect(c.attributes).toEqual({ _tone_vid: "v" });
    expect(atualizar(c, { attributes: { _tone_vid: "" } }).carrinho.attributes).toEqual({});
  });
});

describe("rotas do carrinho", () => {
  const pedido = (metodo: "GET" | "POST", corpo?: unknown) =>
    new NextRequest(`https://heytone.app/demo/${metodo === "GET" ? "cart.js" : "cart/update.js"}`, {
      method: metodo,
      body: corpo ? JSON.stringify(corpo) : undefined,
    });

  it("leitura sem cookie não cria carrinho; o POST que muda grava os dois cookies", async () => {
    const leitura = await GET(pedido("GET"));
    expect(leitura.headers.getSetCookie()).toEqual([]);
    const escrita = await POST(pedido("POST", { attributes: { _tone_vid: "visitante-1" } }));
    const cookies = escrita.headers.getSetCookie();
    expect(cookies.some((c) => c.startsWith(`${COOKIE_CARRINHO}=`) && /HttpOnly/i.test(c))).toBe(true);
    expect(cookies.some((c) => c.startsWith("cart=") && !/HttpOnly/i.test(c))).toBe(true);
  });
});
