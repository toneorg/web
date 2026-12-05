// O catálogo da loja fictícia de /demo (toneorg/tone#34): a marca inventada "Olmé" e as três bases dela.
// Os ids de produto e de Variante imitam os numéricos da Shopify e são os que a Loja `demo` tem no banco
// de produção da tone, gravados por `pnpm loja-demo` (toneorg/tone, `apps/api/scripts/loja-demo`).
// Mudar um código ou um id aqui é mudar lá: `pnpm loja-demo --catalogo` imprime o catálogo de lá.
// Os Tons são cópias de Linhas reais da Biblioteca de âncoras, mas aqui só aparece o código.

/** A Loja `demo` na API de produção: o loader é `${API_TONE}/l/${SLUG_DEMO}.js`. */
export const API_TONE = "https://tone-api.fly.dev";
export const SLUG_DEMO = "demo";
export const NOME_DA_LOJA = "Olmé";
/**
 * Onde a demonstração roda de verdade. A API só atende os domínios da Loja `demo` (heytone.app): em
 * localhost e nas previews da Vercel ela recusa a origem (403) e o loader, como manda a regra, esconde tudo.
 */
export const DEMO_EM_PRODUCAO = "https://heytone.app";

/** Onde a loja mora no site; o carrinho simulado fica sob `RAIZ_DA_LOJA` (`window.Shopify.routes.root`). */
export const CAMINHO_DA_LOJA = "/demo";
export const RAIZ_DA_LOJA = `${CAMINHO_DA_LOJA}/`;

export type TomDaDemo = { variante: string; codigo: string };

export type ProdutoDaDemo = {
  id: string;
  handle: string;
  nome: string;
  titulo: string;
  /** Em centavos. */
  preco: number;
  acabamento: string;
  descricao: string;
  tons: TomDaDemo[];
};

/** A Variante do Tom na posição `i` é `id * 1000 + i + 1`, a mesma conta de `pnpm loja-demo`. */
function produto(p: Omit<ProdutoDaDemo, "titulo" | "tons"> & { codigos: string[] }): ProdutoDaDemo {
  const { codigos, ...resto } = p;
  return {
    ...resto,
    titulo: `Base ${NOME_DA_LOJA} ${p.nome}`,
    tons: codigos.map((codigo, i) => ({ codigo, variante: String(Number(p.id) * 1000 + i + 1) })),
  };
}

export const PRODUTOS: readonly ProdutoDaDemo[] = [
  produto({
    id: "900001",
    handle: "base-veludo-matte",
    nome: "Veludo Matte",
    preco: 8990,
    acabamento: "Matte",
    descricao: "Cobertura média a alta, acabamento aveludado e controle de brilho o dia todo.",
    codigos: "110F 120N 140Q 170Q 200N 205N 210Q 215N 220Q 225N 235N 250N 260N 270Q 275N 290N 300Q 320N 325F 330Q".split(
      " ",
    ),
  }),
  produto({
    id: "900002",
    handle: "base-longa-duracao",
    nome: "Longa Duração",
    preco: 12990,
    acabamento: "Natural",
    descricao: "Fórmula de longa duração que resiste ao calor, com acabamento natural e leve.",
    codigos: (
      "105W 115C 205C 210C 220C 225N 235N 245C 250W 305N 315C 320C 325C 330N 345N 350N 400W 405W 410N " +
      "415W 420W 425C 430C 435C 440N 445N 450W 455W 500C 505N 510N 515W 520W 530W 535N 540C 555C 560C"
    ).split(" "),
  }),
  produto({
    id: "900003",
    handle: "base-pele-de-seda",
    nome: "Pele de Seda",
    preco: 15990,
    acabamento: "Luminoso",
    descricao: "Textura sérum, cobertura leve a média e um brilho de pele saudável.",
    codigos: "0C 0N 0.5N 0.5W 1C 1N 1W 1.5N 2C 2N 2W 2.5N 3C 3N 3W 3.5N 3.5W 4N 4W 4.5N 4.5W 5N 5W 6n 6W 6.5N 7n 7W 8n 9N".split(
      " ",
    ),
  }),
];

/** A página de produto, no caminho de uma PDP da Shopify (o loader também lê o handle da URL). */
export const urlDoProduto = (handle: string) => `${RAIZ_DA_LOJA}products/${handle}`;

export const produtoPorHandle = (handle: string): ProdutoDaDemo | undefined =>
  PRODUTOS.find((p) => p.handle === handle);

const VARIANTES = new Map(PRODUTOS.flatMap((p) => p.tons.map((t) => [t.variante, { produto: p, tom: t }] as const)));

/** O produto e o Tom de uma Variante, ou `undefined` se ela não é desta loja. */
export const varianteDaDemo = (id: string) => VARIANTES.get(id);

export const reais = (centavos: number) =>
  (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
