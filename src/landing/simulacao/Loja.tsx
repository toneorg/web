"use client";
// The invented store of /lojas/simulacao ("LUME") with tone for stores inside it:
// the button, the question sheet, the "pra você" shelf with side-by-side
// comparison, the product page, the bag and the return visit. The store keeps its
// own brand (green, uppercase sans, square buttons); tone speaks inside it with
// its own pills, serif and coral, signed "por tone".
import { CrossMark } from "@/landing/icons";
import { COMPARACAO, LOJA, PRODUTOS, TOM_INDICADO, type Veredito, produto as acharProduto } from "./catalogo";
import type { Atualizar, Estado } from "./estado";
import { CabecalhoTone, Escolha, Marca, ProdutoDesenho, SeloVeredito, temaDaLoja, temaTone, tw } from "./partes";
import { PaginaProduto } from "./Produto";
import { Pedido, Sacola } from "./Sacola";

type Props = { estado: Estado; atualizar: Atualizar };

export function Loja({ estado, atualizar }: Props) {
  const mostraBotao = estado.cena !== "produto" && estado.cena !== "sacola" && estado.cena !== "pedido" && estado.folha === null && !estado.comparando;
  const lado = estado.config.lado === "direita" ? "right-4" : "left-4";
  return (
    <div style={{ ...temaDaLoja, ...temaTone(estado.config) }} className="@container relative flex h-full flex-col bg-(--loja-fundo) text-(--loja-tinta)">
      <p className="bg-(--loja-marca) px-4 py-1.5 text-center text-label tracking-wide text-(--loja-sobre-marca)">
        FRETE GRÁTIS ACIMA DE R$ 149 · TROCA DE TOM GRÁTIS EM 30 DIAS
      </p>
      <TopoLoja estado={estado} atualizar={atualizar} />
      <div className="relative flex-1 overflow-y-auto" data-rolagem>
        {estado.cena === "home" || estado.cena === "pos-compra" ? <Home estado={estado} atualizar={atualizar} /> : null}
        {estado.cena === "vitrine" ? <Vitrine estado={estado} atualizar={atualizar} /> : null}
        {estado.cena === "produto" ? <PaginaProduto estado={estado} atualizar={atualizar} /> : null}
        {estado.cena === "sacola" ? <Sacola estado={estado} atualizar={atualizar} /> : null}
        {estado.cena === "pedido" ? <Pedido atualizar={atualizar} /> : null}
      </div>
      {mostraBotao ? (
        <Marca id="botao" estado={estado} className={`absolute bottom-4 z-10 rounded-(--tw-raio-botao) ${lado}`}>
          <button
            type="button"
            onClick={() => atualizar({ folha: 0, destaque: undefined })}
            className="press inline-flex min-h-11 items-center gap-2 rounded-(--tw-raio-botao) bg-(--tw-escolha) ps-4 pe-5 text-small font-medium text-(--tw-sobre-escolha) shadow-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span className="size-1.5 rounded-full bg-(--tw-acao-suave)" aria-hidden />
            {estado.config.botaoTexto}
            <span className="text-label font-normal text-(--tw-sobre-escolha)/70">por tone</span>
          </button>
        </Marca>
      ) : null}
      {estado.comparando ? <Comparacao estado={estado} atualizar={atualizar} /> : null}
      {estado.folha !== null ? <FolhaPerguntas estado={estado} atualizar={atualizar} /> : null}
    </div>
  );
}

function TopoLoja({ estado, atualizar }: Props) {
  return (
    <div className="flex items-center gap-5 border-b border-(--loja-suave) bg-(--loja-fundo) px-5 py-3.5">
      <button
        type="button"
        onClick={() => atualizar({ cena: "home", folha: null, comparando: false, destaque: undefined })}
        className="text-ui font-semibold tracking-[0.35em] text-(--loja-marca)"
      >
        {LOJA.nome}
      </button>
      <nav aria-label="Categorias da loja" className="hidden gap-5 text-caption font-medium tracking-wide uppercase @3xl:flex">
        {LOJA.categorias.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </nav>
      <span className="ms-auto hidden min-h-9 w-44 items-center rounded-sm border border-(--loja-suave) bg-white/60 px-3 text-caption text-(--loja-tinta)/60 @2xl:inline-flex">
        O que você procura?
      </span>
      <button
        type="button"
        onClick={() => atualizar({ cena: "sacola", folha: null, destaque: undefined })}
        className="ms-auto text-caption font-medium tracking-wide uppercase @2xl:ms-0"
      >
        Sacola ({estado.sacola.length})
      </button>
    </div>
  );
}

/* ---------- Home and the return visit ---------- */

function Home({ estado, atualizar }: Props) {
  const bases = PRODUTOS.filter((p) => p.categoria === "base");
  const abrir = (id: string) => atualizar({ cena: "produto", produtoId: id, pergunta: null, tom: TOM_INDICADO, destaque: undefined });
  return (
    <div className="flex flex-col gap-8 p-5 pb-24">
      {estado.cena === "pos-compra" ? <Retorno estado={estado} atualizar={atualizar} /> : null}
      <div className="grid overflow-hidden rounded-sm bg-(--loja-marca) text-(--loja-sobre-marca) @2xl:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-3 p-7">
          <p className="text-label tracking-[0.2em] uppercase opacity-80">Lançamento</p>
          <p className="text-[1.875rem] leading-tight font-semibold tracking-tight">Segunda Pele, agora em 12 tons.</p>
          <p className="text-small opacity-85">Matte natural que segura o dia inteiro, sem transferir.</p>
          <button
            type="button"
            onClick={() => abrir("segunda-pele")}
            className="mt-2 inline-flex min-h-11 items-center self-start rounded-sm bg-(--loja-sobre-marca) px-5 text-caption font-semibold tracking-[0.12em] text-(--loja-marca) uppercase"
          >
            Comprar agora
          </button>
        </div>
        <div className="grid place-items-center bg-(--loja-suave) px-10 py-6">
          <ProdutoDesenho produto={acharProduto("segunda-pele")} className="h-40 w-auto" />
        </div>
      </div>
      <div className="flex items-baseline justify-between">
        <p className="text-ui font-semibold tracking-wide uppercase">Mais vendidos em pele</p>
        <button type="button" onClick={() => atualizar({ cena: "vitrine", destaque: undefined })} className="text-caption underline underline-offset-4">
          Ver todos
        </button>
      </div>
      <ul className="grid grid-cols-2 gap-4 @2xl:grid-cols-4">
        {bases.slice(0, 4).map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => abrir(p.id)} className="flex w-full flex-col gap-1.5 text-start">
              <span className="mb-1 grid aspect-square place-items-center rounded-sm bg-(--loja-suave)">
                <ProdutoDesenho produto={p} className="h-28 w-auto" />
              </span>
              <span className="text-small font-medium">{p.nome}</span>
              <span className="text-caption opacity-70">★ {p.nota} ({p.avaliacoes})</span>
              <span className="text-small font-semibold tabular-nums">{p.preco}</span>
              <span className="text-caption opacity-70">3x sem juros</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Retorno({ estado, atualizar }: Props) {
  const opcoes = ["Ficou certo", "Ficou claro", "Ficou escuro", "Ainda não usei"];
  return (
    <Marca id="retorno" estado={estado}>
      <div className={`${tw.moldura} step-in rounded-(--tw-raio-cartao) p-px`}>
        <div className="flex flex-col gap-3 rounded-[calc(var(--tw-raio-cartao)-1px)] bg-surface p-5 text-ink">
          <CabecalhoTone titulo="Oi de novo" />
          {estado.feedback ? (
            <p className="text-small">
              Anotado: “{estado.feedback.toLowerCase()}”. Seu tom fica salvo como {TOM_INDICADO} na Segunda Pele, e a tradução de
              tons entre a Aurora Matte e a Lume aprende com isso.
            </p>
          ) : (
            <>
              <p className={`${tw.titulo} text-[1.375rem] leading-snug`}>
                Você levou a Segunda Pele no tom {TOM_INDICADO} há 10 dias. O tom ficou certo?
              </p>
              <div className="flex flex-wrap gap-2">
                {opcoes.map((o) => (
                  <Escolha key={o} ativa={false} onClick={() => atualizar({ feedback: o })}>
                    {o}
                  </Escolha>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </Marca>
  );
}

/* ---------- The question sheet ---------- */

const ANCORAS = ["Aurora Matte, tom 230", "Bela Pele Fluida, tom 7", "Uso outra base", "Não uso base"];
const PELES = ["Oleosa", "Mista", "Seca", "Normal", "Não sei"];
const PRIORIDADES = ["Não transferir", "Durar o dia todo", "Acabamento natural", "Cobrir manchas"];

function FolhaPerguntas({ estado, atualizar }: Props) {
  const passo = estado.folha ?? 0;
  const naPagina = estado.cena === "produto";
  const fechar = () => atualizar({ folha: null, destaque: undefined });
  return (
    <div className="absolute inset-0 z-20 flex items-end bg-scrim @2xl:items-center @2xl:justify-center">
      <div className="sheet-in flex max-h-[92%] w-full flex-col gap-5 overflow-y-auto rounded-t-(--tw-raio-folha) bg-surface p-6 text-ink @2xl:max-w-md @2xl:rounded-(--tw-raio-folha)">
        <div className="flex items-center justify-between">
          <p className="text-caption font-medium">
            {estado.config.botaoTexto} <span className="font-normal text-graphite">· por tone</span>
          </p>
          <button type="button" onClick={fechar} aria-label="Fechar" className="grid size-11 place-items-center rounded-full text-graphite hover:bg-sunken">
            <CrossMark className="size-4" />
          </button>
        </div>
        <ol className="flex gap-1.5" aria-label={`Pergunta ${passo + 1} de 3`}>
          {[0, 1, 2].map((i) => (
            <li key={i} className={`h-1 flex-1 rounded-full ${i <= passo ? "bg-(--tw-acao)" : "bg-sunken"}`} />
          ))}
        </ol>

        {passo === 0 ? (
          <Marca id="ancora" estado={estado} className="flex flex-col gap-4">
            <p className={`${tw.pergunta} text-[1.5rem] leading-snug`}>Qual base você usa hoje, e em que tom?</p>
            <p className="text-small text-graphite">Eu traduzo para os tons da Lume. Se não usar nenhuma, tudo bem.</p>
            <div className="flex flex-col items-start gap-2">
              {ANCORAS.map((a) => (
                <Escolha key={a} ativa={estado.ancora === a} onClick={() => atualizar({ ancora: a, folha: 1, destaque: undefined })}>
                  {a}
                </Escolha>
              ))}
            </div>
            <p className="text-caption text-graphite">Marcas fictícias, só para a simulação.</p>
          </Marca>
        ) : null}

        {passo === 1 ? (
          <div className="flex flex-col gap-4">
            <p className={`${tw.pergunta} text-[1.5rem] leading-snug`}>Como sua pele fica no fim do dia?</p>
            <div className="flex flex-wrap gap-2">
              {PELES.map((p) => (
                <Escolha key={p} ativa={estado.pele === p} onClick={() => atualizar({ pele: p, folha: 2 })}>
                  {p}
                </Escolha>
              ))}
            </div>
          </div>
        ) : null}

        {passo === 2 ? (
          <div className="flex flex-col gap-4">
            <p className={`${tw.pergunta} text-[1.5rem] leading-snug`}>O que mais importa nessa base?</p>
            <p className="text-small text-graphite">Escolha até duas.</p>
            <div className="flex flex-wrap gap-2">
              {PRIORIDADES.map((p) => {
                const ativa = estado.prioridades.includes(p);
                return (
                  <Escolha
                    key={p}
                    ativa={ativa}
                    onClick={() =>
                      atualizar({ prioridades: ativa ? estado.prioridades.filter((x) => x !== p) : [...estado.prioridades, p].slice(-2) })
                    }
                  >
                    {p}
                  </Escolha>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() =>
                atualizar(
                  naPagina
                    ? { folha: null, tom: TOM_INDICADO, empurrao: false, destaque: undefined }
                    : { folha: null, cena: "vitrine", destaque: undefined },
                )
              }
              className="press mt-2 inline-flex min-h-12 items-center justify-center rounded-(--tw-raio-botao) bg-(--tw-acao) px-6 text-ui font-medium text-(--tw-sobre-acao) shadow-(--tw-sombra-acao)"
            >
              {naPagina ? "Ver meu veredito" : "Ver as bases que combinam"}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* ---------- The "pra você" shelf and the comparison ---------- */

const FILTROS = [
  { nome: "Não transfere", n: 3 },
  { nome: "Pele oleosa", n: 4 },
  { nome: "Longa duração", n: 3 },
  { nome: "Para pele madura", n: 2 },
  { nome: "Cobre manchas", n: 1 },
];
const ORDEM: Veredito[] = ["combina", "ressalva", "outra", "incerto"];

function Vitrine({ estado, atualizar }: Props) {
  const bases = PRODUTOS.filter((p) => p.categoria === "base").sort((a, b) => ORDEM.indexOf(a.veredito) - ORDEM.indexOf(b.veredito));
  const alternar = (id: string) =>
    atualizar({ comparar: estado.comparar.includes(id) ? estado.comparar.filter((x) => x !== id) : [...estado.comparar, id].slice(-3) });
  return (
    <div className="flex flex-col gap-5 p-5 pb-28">
      <div className="flex flex-col gap-1.5">
        <p className="text-caption opacity-70">Início › Pele › Bases</p>
        <p className="text-[1.625rem] leading-tight font-semibold tracking-tight">Bases</p>
      </div>
      <div className="flex flex-col gap-3 rounded-(--tw-raio-cartao) bg-surface p-4 text-ink shadow-raised">
        <CabecalhoTone titulo="Ordenado pra você" />
        <p className="text-small text-graphite">
          {estado.ancora ?? "Sem base de referência"} · pele {estado.pele?.toLowerCase() ?? "não informada"}
          {estado.prioridades.length ? ` · ${estado.prioridades.join(", ").toLowerCase()}` : ""}
        </p>
        <Marca id="filtros" estado={estado}>
          <ul className="flex flex-wrap gap-2" aria-label="Filtros do mapa de dúvidas">
            {FILTROS.map((f, i) => (
              <li
                key={f.nome}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-(--tw-raio-botao) px-3.5 text-caption ${
                  i === 0 ? "bg-(--tw-escolha) text-(--tw-sobre-escolha)" : "bg-surface text-ink shadow-raised"
                }`}
              >
                {f.nome}
                <span className={i === 0 ? "text-(--tw-sobre-escolha)/70" : "text-graphite"}>{f.n}</span>
              </li>
            ))}
          </ul>
        </Marca>
      </div>
      <ul className="grid gap-3 @2xl:grid-cols-2">
        {bases.map((p) => {
          const marcado = estado.comparar.includes(p.id);
          return (
            <li key={p.id} className="flex flex-col gap-3 rounded-sm bg-white/70 p-3">
              <button
                type="button"
                onClick={() => atualizar({ cena: "produto", produtoId: p.id, pergunta: null, tom: TOM_INDICADO, destaque: undefined })}
                className="flex w-full gap-4 text-start"
              >
                <span className="grid size-24 shrink-0 place-items-center rounded-sm bg-(--loja-suave)">
                  <ProdutoDesenho produto={p} className="h-20 w-auto" />
                </span>
                <span className="flex flex-col gap-1.5">
                  <span className="text-small font-semibold">{p.nome}</span>
                  <span className="text-small font-semibold tabular-nums">{p.preco}</span>
                  <SeloVeredito veredito={p.veredito}>
                    {p.selo} · {TOM_INDICADO}
                  </SeloVeredito>
                  <span className="text-caption opacity-75">{p.resumo}</span>
                </span>
              </button>
              <label className="flex min-h-9 cursor-pointer items-center gap-2 self-start text-caption">
                <input type="checkbox" checked={marcado} onChange={() => alternar(p.id)} className="size-4 accent-ink" />
                Comparar com a tone
              </label>
            </li>
          );
        })}
      </ul>
      {estado.comparar.length >= 2 ? (
        <div className="step-in sticky bottom-3 z-10 flex items-center justify-between gap-3 rounded-(--tw-raio-botao) bg-(--tw-escolha) py-2 ps-5 pe-2 text-(--tw-sobre-escolha) shadow-raised">
          <span className="text-small">{estado.comparar.length} bases marcadas</span>
          <button
            type="button"
            onClick={() => atualizar({ comparando: true })}
            className="press inline-flex min-h-10 items-center rounded-(--tw-raio-botao) bg-(--tw-acao) px-4 text-caption font-medium text-(--tw-sobre-acao)"
          >
            Comparar pra mim
          </button>
        </div>
      ) : null}
    </div>
  );
}

function Comparacao({ estado, atualizar }: Props) {
  const ids = estado.comparar;
  const melhor = ids.includes("segunda-pele")
    ? "segunda-pele"
    : [...ids].sort((a, b) => ORDEM.indexOf(acharProduto(a).veredito) - ORDEM.indexOf(acharProduto(b).veredito))[0];
  const outros = ids.filter((id) => id !== melhor).map(acharProduto);
  return (
    <div className="absolute inset-0 z-20 flex items-end bg-scrim @2xl:items-center @2xl:justify-center">
      <Marca id="comparacao" estado={estado} className="w-full @2xl:max-w-2xl">
        <div className="sheet-in flex max-h-[38rem] flex-col gap-4 overflow-y-auto rounded-t-(--tw-raio-folha) bg-surface p-5 text-ink @2xl:rounded-(--tw-raio-folha)">
          <div className="flex items-center justify-between gap-3">
            <CabecalhoTone titulo="Comparando pra você" />
            <button
              type="button"
              onClick={() => atualizar({ comparando: false, destaque: undefined })}
              aria-label="Fechar"
              className="grid size-11 shrink-0 place-items-center rounded-full text-graphite hover:bg-sunken"
            >
              <CrossMark className="size-4" />
            </button>
          </div>
          <p className={`${tw.titulo} text-[1.375rem] leading-snug`}>
            Eu levaria a {acharProduto(melhor).nome.replace("Base ", "")}.{" "}
            {melhor === "segunda-pele"
              ? "É a única que segura pele oleosa o dia todo e quase não transfere."
              : acharProduto(melhor).resumo}{" "}
            <span className="text-graphite">
              {outros.map((o) => `A ${o.nome.replace("Base ", "")}: ${o.resumo.charAt(0).toLowerCase()}${o.resumo.slice(1)}`).join(" ")}
            </span>
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[28rem] text-small">
              <thead>
                <tr>
                  <th className="w-32" />
                  {ids.map((id) => (
                    <th key={id} className={`px-2 pb-3 text-start align-bottom ${id === melhor ? "text-ink" : "text-graphite"}`}>
                      <span className="flex flex-col gap-1.5">
                        <span className="grid size-14 place-items-center rounded-thumb bg-paper">
                          <ProdutoDesenho produto={acharProduto(id)} className="h-11 w-auto" />
                        </span>
                        <span className="text-caption font-medium">{acharProduto(id).nome.replace("Base ", "")}</span>
                        {id === melhor ? <SeloVeredito veredito="combina">Pra você</SeloVeredito> : null}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARACAO.map((linha) => (
                  <tr key={linha.atributo} className="border-t border-rule">
                    <th scope="row" className="py-2.5 pe-2 text-start text-caption font-normal text-graphite">
                      {linha.atributo}
                    </th>
                    {ids.map((id) => (
                      <td key={id} className={`px-2 py-2.5 ${linha.vence === id ? "font-medium text-(--tw-acao-texto)" : "text-ink"}`}>
                        {linha.valores[id] ?? "—"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-caption text-graphite">Comparado pelo que você disse que importa: não transferir e durar o dia todo.</p>
        </div>
      </Marca>
    </div>
  );
}
