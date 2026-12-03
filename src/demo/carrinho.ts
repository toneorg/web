// O carrinho simulado da loja fictícia de /demo: o pedaço da Ajax API da Shopify que o loader da tone
// usa (`GET cart.js`, `POST cart/add.js`, `POST cart/update.js`), mais `POST cart/clear.js` para
// recomeçar a demonstração. Como na loja de mentira do e2e da tone (toneorg/tone:apps/e2e/suite/loja.ts),
// mas sem servidor com estado: o carrinho mora num cookie do próprio visitante, e as rotas em
// `src/app/demo/cart*` só leem e regravam esse cookie.
import { varianteDaDemo } from "./catalogo";

export type LinhaDoCarrinho = { id: number; quantity: number; properties: Record<string, string> };
export type Carrinho = { token: string; items: LinhaDoCarrinho[]; attributes: Record<string, string> };

/** Cookie com o carrinho inteiro (só o servidor lê). */
export const COOKIE_CARRINHO = "tone_demo_carrinho";
/**
 * O token do carrinho, legível pela página: o loader lê `cart` para saber quando o carrinho mudou
 * (na Shopify, o checkout fecha um carrinho e abre outro).
 */
export const COOKIE_TOKEN = "cart";

/** Limites da sacola. O teto de verdade é o tamanho do cookie (`MAX_COOKIE`, abaixo dos 4 KB do navegador). */
const MAX_LINHAS = 12;
const MAX_CHAVES = 8;
const MAX_TEXTO = 128;
const MAX_QUANTIDADE = 10;
const MAX_COOKIE = 3800;

/** O que cada operação devolve: a resposta HTTP e o carrinho a gravar (o mesmo de antes, se recusou). */
export type Resposta = { status: number; corpo: unknown; carrinho: Carrinho };

export const novoCarrinho = (): Carrinho => ({ token: crypto.randomUUID(), items: [], attributes: {} });

/** Só pares texto → texto, poucos e curtos; o resto é ignorado. */
function textos(valor: unknown): Record<string, string> {
  if (!valor || typeof valor !== "object" || Array.isArray(valor)) return {};
  const pares = Object.entries(valor).filter(
    (par): par is [string, string] =>
      typeof par[1] === "string" && par[0].length <= MAX_TEXTO && par[1].length <= MAX_TEXTO,
  );
  return Object.fromEntries(pares.slice(0, MAX_CHAVES));
}

export function lerCarrinho(cookie: string | undefined): Carrinho {
  if (!cookie) return novoCarrinho();
  try {
    const c = JSON.parse(cookie) as Partial<Carrinho>;
    if (typeof c.token !== "string" || c.token.length > 64 || !Array.isArray(c.items)) return novoCarrinho();
    const items = c.items
      .filter((i) => varianteDaDemo(String(i?.id)) && Number.isInteger(i.quantity) && i.quantity > 0)
      .map((i) => ({ id: Number(i.id), quantity: Math.min(i.quantity, MAX_QUANTIDADE), properties: textos(i.properties) }))
      .slice(0, MAX_LINHAS);
    return { token: c.token, items, attributes: textos(c.attributes) };
  } catch {
    return novoCarrinho();
  }
}

export const gravarCarrinho = (c: Carrinho): string => JSON.stringify(c);

/** A linha como a Ajax API devolve, com o nome do produto e do Tom para a página mostrar. */
function linhaComNomes(l: LinhaDoCarrinho) {
  const v = varianteDaDemo(String(l.id));
  return {
    ...l,
    variant_id: l.id,
    product_title: v?.produto.titulo ?? "",
    variant_title: v ? `Tom ${v.tom.codigo}` : "",
    price: v?.produto.preco ?? 0,
  };
}

/** `GET cart.js`. */
export function comoJson(c: Carrinho) {
  const items = c.items.map(linhaComNomes);
  return {
    token: c.token,
    item_count: items.reduce((n, i) => n + i.quantity, 0),
    total_price: items.reduce((n, i) => n + i.price * i.quantity, 0),
    items,
    attributes: c.attributes,
  };
}

const mesmasPropriedades = (a: Record<string, string>, b: Record<string, string>) =>
  JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());

const recusar = (carrinho: Carrinho, description: string): Resposta => ({
  status: 422,
  corpo: { status: 422, message: "Cart Error", description },
  carrinho,
});

const cabeNoCookie = (c: Carrinho) => encodeURIComponent(gravarCarrinho(c)).length <= MAX_COOKIE;

/**
 * `POST cart/add.js`, com `{items: [...]}` ou um item solto. Variante desconhecida dá 422, como a
 * Shopify faz com esgotado. A mesma Variante com as mesmas propriedades soma na linha que já existe.
 * Não muda `atual`: tudo ou nada.
 */
export function adicionar(atual: Carrinho, corpo: unknown): Resposta {
  const pedido = (corpo && typeof corpo === "object" ? corpo : {}) as { items?: unknown };
  const itens = (Array.isArray(pedido.items) ? pedido.items : [pedido]) as Record<string, unknown>[];
  const novos: LinhaDoCarrinho[] = [];
  for (const item of itens) {
    const id = Number(item?.id);
    const quantity = item?.quantity === undefined ? 1 : Number(item.quantity);
    if (!varianteDaDemo(String(id))) return recusar(atual, "Variante indisponível");
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTIDADE) {
      return recusar(atual, "Quantidade inválida");
    }
    novos.push({ id, quantity, properties: textos(item.properties) });
  }
  const c = structuredClone(atual);
  for (const novo of novos) {
    const igual = c.items.find((l) => l.id === novo.id && mesmasPropriedades(l.properties, novo.properties));
    if (igual) igual.quantity = Math.min(igual.quantity + novo.quantity, MAX_QUANTIDADE);
    else c.items.push(novo);
  }
  if (c.items.length > MAX_LINHAS || !cabeNoCookie(c)) return recusar(atual, "Sacola cheia");
  return { status: 200, corpo: { items: novos.map(linhaComNomes) }, carrinho: c };
}

/** `POST cart/update.js`: só `attributes`; valor vazio apaga o atributo, como na Shopify. */
export function atualizar(atual: Carrinho, corpo: unknown): Resposta {
  const bruto = (corpo && typeof corpo === "object" ? (corpo as { attributes?: unknown }).attributes : undefined) ?? {};
  const c = structuredClone(atual);
  for (const [chave, valor] of Object.entries(textos(bruto))) {
    if (valor === "") delete c.attributes[chave];
    else if (chave in c.attributes || Object.keys(c.attributes).length < MAX_CHAVES) c.attributes[chave] = valor;
  }
  if (!cabeNoCookie(c)) return recusar(atual, "Atributos demais");
  return { status: 200, corpo: comoJson(c), carrinho: c };
}
