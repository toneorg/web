"use client";
// The store's side of /lojas/simulacao: tone for stores as a work tool. A side
// navigation, one header per page with at most one main action, tables as the
// structure, and one vocabulary of tags, bars and buttons across every page.
// Lists open their detail beside them (verdicts, product sheets). Every number
// here is an illustration.
import type { ReactNode } from "react";
import { CheckMark } from "@/landing/icons";
import { type Atributo, FICHAS, type Fim, GANHO_SEMANAS, LOJA, MAPA_DUVIDAS, type Veredito, VEREDITOS_DADOS } from "./catalogo";
import { type Aba, type Atualizar, CONFIG_INICIAL, type Config, type Estado } from "./estado";
import { Marca, temaDaLoja, temaTone, tw } from "./partes";

type Props = { estado: Estado; atualizar: Atualizar };

const PAGINAS: { id: Aba; nome: string; icone: (p: { className?: string }) => ReactNode; conta?: string }[] = [
  { id: "resultado", nome: "Visão geral", icone: IconeVisao },
  { id: "duvidas", nome: "Dúvidas", icone: IconeDuvidas, conta: "4" },
  { id: "vereditos", nome: "Vereditos", icone: IconeVereditos },
  { id: "mapa", nome: "Catálogo", icone: IconeCatalogo, conta: "3" },
  { id: "config", nome: "Aparência e regras", icone: IconeAparencia },
];

export function Painel({ estado, atualizar }: Props) {
  const ir = (aba: Aba) => atualizar({ aba, destaque: undefined });
  return (
    <div className="@container flex h-full bg-paper text-ink">
      {/* Side navigation, from 48rem of frame */}
      <aside className="hidden w-56 shrink-0 flex-col gap-6 px-3 py-5 @3xl:flex">
        <div className="flex items-center gap-3 px-2">
          <span
            style={temaDaLoja}
            className="grid size-9 shrink-0 place-items-center rounded-thumb bg-(--loja-marca) text-caption font-semibold tracking-[0.2em] text-(--loja-sobre-marca)"
            aria-hidden
          >
            L
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-small font-medium">Lume</span>
            <span className="text-caption text-graphite">tone para lojas</span>
          </span>
        </div>
        <nav aria-label="Seções do painel">
          <ul className="flex flex-col gap-0.5">
            {PAGINAS.map((p) => {
              const ativa = estado.aba === p.id;
              const Icone = p.icone;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => ir(p.id)}
                    aria-current={ativa ? "page" : undefined}
                    className={`flex min-h-10 w-full items-center gap-3 rounded-thumb px-2.5 text-small transition-colors duration-150 ${
                      ativa ? "bg-accent-soft font-medium text-accent-text" : "text-graphite hover:bg-sunken hover:text-ink"
                    }`}
                  >
                    <Icone className="size-[18px] shrink-0" />
                    <span className="flex-1 text-start">{p.nome}</span>
                    {p.conta ? (
                      <span className={`text-caption tabular-nums ${ativa ? "text-accent-text" : "text-graphite"}`}>{p.conta}</span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="mt-auto flex flex-col gap-2 px-2.5">
          <div className="flex items-baseline justify-between text-caption">
            <span className="text-graphite">Piloto</span>
            <span className="tabular-nums">semana 6 de 8</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-sunken">
            <div className="h-full w-3/4 rounded-full bg-accent" />
          </div>
          <p className="text-caption text-graphite">Grupo de controle: {estado.config.holdout}% das visitas</p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Compact navigation, below 48rem of frame */}
        <nav aria-label="Seções do painel" className="flex gap-1 overflow-x-auto border-b border-rule bg-paper px-3 py-2 @3xl:hidden">
          {PAGINAS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => ir(p.id)}
              aria-current={estado.aba === p.id ? "page" : undefined}
              className={`inline-flex min-h-9 shrink-0 items-center rounded-full px-3.5 text-caption font-medium ${
                estado.aba === p.id ? "bg-accent-soft text-accent-text" : "text-graphite"
              }`}
            >
              {p.nome}
            </button>
          ))}
        </nav>
        {/* Its own container: the page's grids follow the width the content really has. */}
        <div className="@container flex-1 overflow-y-auto bg-surface @3xl:my-2 @3xl:me-2 @3xl:rounded-panel @3xl:shadow-raised" data-rolagem>
          <div className="mx-auto flex max-w-5xl flex-col gap-10 px-5 py-6 @3xl:px-8 @3xl:py-7">
            {estado.aba === "resultado" ? <VisaoGeral estado={estado} /> : null}
            {estado.aba === "duvidas" ? <Duvidas estado={estado} atualizar={atualizar} /> : null}
            {estado.aba === "vereditos" ? <Vereditos estado={estado} atualizar={atualizar} /> : null}
            {estado.aba === "mapa" ? <Catalogo estado={estado} atualizar={atualizar} /> : null}
            {estado.aba === "config" ? <Aparencia estado={estado} atualizar={atualizar} /> : null}
            <p className="text-caption text-graphite">Números ilustrativos, para mostrar o formato do painel.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- One vocabulary ---------- */

function Cabecalho({ titulo, sub, acao }: { titulo: string; sub: string; acao?: ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div className="flex max-w-2xl flex-col gap-1.5">
        <h3 className="display-sm text-ink">{titulo}</h3>
        <p className="text-small text-graphite">{sub}</p>
      </div>
      {acao}
    </header>
  );
}

function Secao({ titulo, sub, lado, children }: { titulo: string; sub?: string; lado?: ReactNode; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <div className="flex flex-col gap-0.5">
          <h4 className="text-subheading text-ink">{titulo}</h4>
          {sub ? <p className="text-caption text-graphite">{sub}</p> : null}
        </div>
        {lado}
      </div>
      {children}
    </section>
  );
}

type TomSelo = "neutro" | "bom" | "atencao";
function Selo({ tom = "neutro", children }: { tom?: TomSelo; children: ReactNode }) {
  const estilo: Record<TomSelo, string> = {
    neutro: "bg-sunken text-graphite",
    bom: "bg-sunken text-ink",
    atencao: "bg-accent-soft text-accent-text",
  };
  return (
    <span className={`inline-flex min-h-6 shrink-0 items-center gap-1 rounded-tag px-2 text-caption whitespace-nowrap ${estilo[tom]}`}>
      {tom === "bom" ? <CheckMark className="size-3" /> : null}
      {children}
    </span>
  );
}

function Botao({
  tipo = "secundario",
  onClick,
  disabled,
  children,
}: {
  tipo?: "principal" | "secundario" | "discreto";
  onClick?: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  const estilo = {
    principal: "bg-accent text-on-accent shadow-glow hover:bg-accent-pressed focus-visible:outline-accent-text",
    secundario: "bg-surface text-ink shadow-raised hover:bg-paper focus-visible:outline-ink",
    discreto: "text-ink hover:bg-sunken focus-visible:outline-ink",
  }[tipo];
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`press inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full px-4 text-ui font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 ${estilo}`}
    >
      {children}
    </button>
  );
}

function Barra({ valor, max = 100, forte = false }: { valor: number; max?: number; forte?: boolean }) {
  return (
    <span className="block h-1.5 w-full overflow-hidden rounded-full bg-sunken">
      <span className={`block h-full rounded-full ${forte ? "bg-accent" : "bg-control"}`} style={{ width: `${(valor / max) * 100}%` }} />
    </span>
  );
}

function Segmentado<T extends string>({
  rotulo,
  opcoes,
  valor,
  escolher,
}: {
  rotulo: string;
  opcoes: [T, string][];
  valor: T;
  escolher: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={rotulo} className="inline-flex flex-wrap gap-1 rounded-full bg-sunken p-1">
      {opcoes.map(([id, nome]) => (
        <button
          key={id}
          type="button"
          aria-pressed={valor === id}
          onClick={() => escolher(id)}
          className={`inline-flex min-h-8 items-center rounded-full px-3.5 text-caption font-medium transition-colors duration-150 ${
            valor === id ? "bg-surface text-ink shadow-raised" : "text-graphite hover:text-ink"
          }`}
        >
          {nome}
        </button>
      ))}
    </div>
  );
}

/** A table's head cell and body cell, so every table in the panel reads the same. */
const th = "pb-2.5 text-start text-caption font-normal text-graphite";
const td = "py-3 pe-4 align-middle";

/* ---------- Visão geral ---------- */

function VisaoGeral({ estado }: { estado: Estado }) {
  const h = estado.config.holdout;
  return (
    <>
      <Cabecalho
        titulo="Visão geral"
        sub="Piloto de 4 de novembro a 29 de dezembro. Dados até ontem."
        acao={
          <Botao tipo="principal">
            <IconeBaixar className="size-4" />
            Baixar relatório
          </Botao>
        }
      />

      <Marca id="ganho" estado={estado}>
        <section className="grid gap-8 @3xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] @3xl:items-center">
          <div className="flex flex-col gap-4">
            <h4 className="text-subheading text-ink">O ganho da tone</h4>
            <p className="font-display text-[1.625rem] leading-snug text-ink">
              Quem viu a tone gastou <span className="tabular-nums">R$ 2,78</span> por visita. O grupo de controle,{" "}
              <span className="tabular-nums">R$ 2,41</span>.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Selo tom="atencao">+15% de receita por visita</Selo>
              <span className="text-caption text-graphite">entre +6% e +24%, com 95% de confiança</span>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-1 border-t border-rule pt-4 text-caption">
              <dt className="text-graphite">Visitas no piloto</dt>
              <dd className="text-end tabular-nums">41.208</dd>
              <dt className="text-graphite">No grupo de controle</dt>
              <dd className="text-end tabular-nums">{h}%</dd>
              <dt className="text-graphite">Resultado confiável desde</dt>
              <dd className="text-end">semana 3</dd>
            </dl>
          </div>
          <GraficoGanho />
        </section>
      </Marca>

      <Secao titulo="Uso" sub="Últimos 7 dias">
        <dl className="grid grid-cols-2 gap-y-6 @3xl:grid-cols-4 @3xl:divide-x @3xl:divide-rule">
          {[
            ["Vereditos mostrados", "4.060", "3.120 na página do produto"],
            ["Compraram depois do veredito", "7,3%", "4,9% no grupo de controle"],
            ["Tom certo depois da compra", "89%", "de 212 respostas"],
            ["Usaram “Lembrar de mim”", "12%", "de quem viu um veredito"],
          ].map(([rotulo, valor, contexto]) => (
            <div key={rotulo} className="flex flex-col gap-1 @3xl:px-5 @3xl:first:ps-0">
              <dt className="text-caption text-graphite">{rotulo}</dt>
              <dd className="text-[1.375rem] leading-tight font-medium text-ink tabular-nums">{valor}</dd>
              <dd className="text-caption text-graphite">{contexto}</dd>
            </div>
          ))}
        </dl>
      </Secao>

      <Secao titulo="Por ponto de entrada" sub="Onde a cliente encontrou a tone">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] text-small">
            <thead>
              <tr>
                <th className={th}>Entrada</th>
                <th className={`${th} text-end`}>Usos</th>
                <th className={`${th} text-end`}>Conversão</th>
                <th className={`${th} text-end`}>Receita atribuída</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {[
                ["Veredito na página do produto", "3.120", "6,8%", "R$ 36.900"],
                ["Botão “Me ajuda a escolher”", "940", "9,1%", "R$ 11.400"],
              ].map(([e, u, c, r]) => (
                <tr key={e} className="border-t border-rule">
                  <td className={td}>{e}</td>
                  <td className={`${td} text-end`}>{u}</td>
                  <td className={`${td} text-end`}>{c}</td>
                  <td className={`${td} pe-0 text-end`}>{r}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-caption text-graphite">
          Receita atribuída soma toda compra de quem usou a tone em até 7 dias. O ganho que conta é a comparação com o grupo de
          controle, acima.
        </p>
      </Secao>
    </>
  );
}

/** Weekly gain with its 95% band, against the zero line. */
function GraficoGanho() {
  const W = 360;
  const H = 180;
  const m = { t: 14, r: 12, b: 26, l: 34 };
  const min = -10;
  const max = 30;
  const x = (i: number) => m.l + (i * (W - m.l - m.r)) / (GANHO_SEMANAS.length - 1);
  const y = (v: number) => m.t + ((max - v) * (H - m.t - m.b)) / (max - min);
  const faixa = [
    ...GANHO_SEMANAS.map((s, i) => `${x(i)},${y(s.max)}`),
    ...[...GANHO_SEMANAS].reverse().map((s, i) => `${x(GANHO_SEMANAS.length - 1 - i)},${y(s.min)}`),
  ].join(" ");
  const linha = GANHO_SEMANAS.map((s, i) => `${i ? "L" : "M"}${x(i)},${y(s.ganho)}`).join(" ");
  return (
    <figure className="flex w-full max-w-[26rem] flex-col gap-2 justify-self-center">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Ganho por semana: de 4% na semana 1 a 15% na semana 6, sempre acima de zero desde a semana 3">
        {[0, 10, 20].map((v) => (
          <g key={v}>
            <line x1={m.l} x2={W - m.r} y1={y(v)} y2={y(v)} stroke="var(--color-rule)" strokeDasharray={v === 0 ? "0" : "3 4"} />
            <text x={m.l - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="var(--color-graphite)">
              {v === 0 ? "0" : `+${v}%`}
            </text>
          </g>
        ))}
        <polygon points={faixa} fill="var(--color-accent-soft)" />
        <path d={linha} fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinejoin="round" />
        {GANHO_SEMANAS.map((s, i) => (
          <g key={s.semana}>
            <circle cx={x(i)} cy={y(s.ganho)} r={i === GANHO_SEMANAS.length - 1 ? 4 : 2.5} fill="var(--color-accent)" />
            <text x={x(i)} y={H - 6} textAnchor="middle" fontSize="11" fill="var(--color-graphite)">
              {s.semana}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="text-caption text-graphite">Ganho por semana. A faixa é o intervalo de 95%.</figcaption>
    </figure>
  );
}

/* ---------- Dúvidas ---------- */

const PERGUNTAS: { q: string; n: number; como: string; lacuna?: boolean }[] = [
  { q: "Qual é o meu tom na Lume?", n: 520, como: "Tradução de tom" },
  { q: "Oxida?", n: 312, como: "Avaliações" },
  { q: "Transfere na máscara?", n: 254, como: "Ficha" },
  { q: "Tem fragrância?", n: 188, como: "Sem resposta em 14 produtos", lacuna: true },
  { q: "Serve para pele madura?", n: 141, como: "Avaliações" },
  { q: "É vegana?", n: 96, como: "Sem resposta em 22 produtos", lacuna: true },
];

function Duvidas({ estado, atualizar }: Props) {
  const maior = PERGUNTAS[0].n;
  return (
    <>
      <Cabecalho
        titulo="Dúvidas"
        sub="O que perguntaram nos últimos 7 dias. Sempre agregado: nenhuma pessoa aparece sozinha."
        acao={<Botao tipo="principal">Exportar lacunas</Botao>}
      />

      <Secao titulo="Perguntas mais feitas" sub="E de onde veio a resposta">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] text-small">
            <thead>
              <tr>
                <th className={th}>Pergunta</th>
                <th className={`${th} w-48`}>Vezes</th>
                <th className={th}>Resposta veio de</th>
              </tr>
            </thead>
            <tbody>
              {PERGUNTAS.map((p) => (
                <tr key={p.q} className="border-t border-rule">
                  <td className={td}>{p.q}</td>
                  <td className={td}>
                    <span className="flex items-center gap-3">
                      <span className="w-10 text-end tabular-nums">{p.n}</span>
                      <Barra valor={p.n} max={maior} />
                    </span>
                  </td>
                  <td className={`${td} pe-0`}>
                    <Selo tom={p.lacuna ? "atencao" : "neutro"}>{p.como}</Selo>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Secao>

      <Marca id="lacunas" estado={estado}>
        <div className="grid gap-10 @3xl:grid-cols-2">
          <Secao titulo="O que falta nas suas páginas" sub="Completar isso tira a dúvida antes de ela perguntar">
            <ul className="flex flex-col">
              {[
                ["Fragrância não informada", "14 de 22 produtos de pele"],
                ["Vegana ou não", "22 de 22 produtos"],
                ["Duração sem número", "9 bases"],
                ["Sem foto da cor aplicada", "31 tons"],
              ].map(([o, onde]) => (
                <li key={o} className="flex items-center justify-between gap-4 border-t border-rule py-3 first:border-0 first:pt-0">
                  <span className="flex flex-col">
                    <span className="text-small text-ink">{o}</span>
                    <span className="text-caption text-graphite">{onde}</span>
                  </span>
                  <Botao tipo="discreto" onClick={() => atualizar({ aba: "mapa", catalogo: "fichas", destaque: undefined })}>
                    Ver fichas
                  </Botao>
                </li>
              ))}
            </ul>
          </Secao>
          <Secao titulo="Onde o catálogo não alcança" sub="O que elas procuram e a loja não tem">
            <ul className="flex flex-col">
              {[
                ["7% não acharam o tom da base que usam", "O tom mais profundo da Segunda Pele é o 60Q."],
                ["A Hidra Cremosa perde para a Segunda Pele", "Recebeu “melhor outra opção” em 61% dos vereditos: o público dela tem pele oleosa ou mista."],
              ].map(([o, detalhe]) => (
                <li key={o} className="flex flex-col gap-0.5 border-t border-rule py-3 first:border-0 first:pt-0">
                  <span className="text-small text-ink">{o}</span>
                  <span className="text-caption text-graphite">{detalhe}</span>
                </li>
              ))}
            </ul>
          </Secao>
        </div>
      </Marca>

      <Secao titulo="Quem está decidindo" sub="Mínimo de 20 pessoas por grupo">
        <div className="grid gap-8 @3xl:grid-cols-2">
          <Distribuicao
            titulo="Base que usam hoje"
            itens={[
              ["Aurora Matte", 34],
              ["Bela Pele Fluida", 21],
              ["Outras marcas", 31],
              ["Não usam base", 14],
            ]}
          />
          <Distribuicao
            titulo="Tipo de pele"
            itens={[
              ["Oleosa", 41],
              ["Mista", 33],
              ["Seca", 14],
              ["Não sabem", 12],
            ]}
          />
        </div>
      </Secao>
    </>
  );
}

function Distribuicao({ titulo, itens }: { titulo: string; itens: [string, number][] }) {
  return (
    <div className="flex flex-col gap-2.5">
      <p className="text-caption text-graphite">{titulo}</p>
      {itens.map(([nome, pct]) => (
        <div key={nome} className="grid grid-cols-[9rem_1fr_2.75rem] items-center gap-3 text-small">
          <span className="truncate">{nome}</span>
          <Barra valor={pct} max={50} />
          <span className="text-end text-graphite tabular-nums">{pct}%</span>
        </div>
      ))}
    </div>
  );
}

/* ---------- Vereditos ---------- */

const FIM: Record<Fim, TomSelo> = { comprou: "bom", trocou: "bom", saiu: "neutro" };
const NIVEL: Record<Veredito, TomSelo> = { combina: "atencao", ressalva: "neutro", outra: "neutro", incerto: "neutro" };

function Vereditos({ estado, atualizar }: Props) {
  const filtro = estado.filtroVeredito;
  const lista = VEREDITOS_DADOS.map((v, i) => ({ ...v, i })).filter((v) =>
    filtro === "todos" ? true : filtro === "incerto" ? v.nivel === "incerto" : filtro === "comprou" ? v.fim !== "saiu" : v.fim === "saiu",
  );
  const sel = VEREDITOS_DADOS[estado.vereditoSel] ?? VEREDITOS_DADOS[0];
  return (
    <>
      <Cabecalho titulo="Vereditos" sub="O que a tone disse em nome da Lume. Sessões anônimas: sem nome, e-mail ou telefone." />
      <Marca id="vereditos" estado={estado}>
        <div className="flex flex-col gap-4">
          <Segmentado
            rotulo="Filtrar vereditos"
            opcoes={[
              ["todos", "Todos"],
              ["comprou", "Compraram"],
              ["saiu", "Saíram sem comprar"],
              ["incerto", "Sem certeza"],
            ]}
            valor={filtro}
            escolher={(v) => atualizar({ filtroVeredito: v })}
          />
          <div className="grid gap-6 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,19rem)]">
            <ul className="flex flex-col gap-1">
              {lista.map((v) => {
                const ativo = v.i === estado.vereditoSel;
                return (
                  <li key={v.quando}>
                    <button
                      type="button"
                      onClick={() => atualizar({ vereditoSel: v.i })}
                      aria-pressed={ativo}
                      className={`flex w-full flex-col gap-1.5 rounded-thumb px-3 py-3 text-start transition-colors duration-150 ${
                        ativo ? "bg-paper shadow-raised" : "hover:bg-paper"
                      }`}
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="text-small font-medium text-ink">{v.produto}</span>
                        <span className="text-caption text-graphite tabular-nums">{v.quando}</span>
                      </span>
                      <span className="flex flex-wrap items-center gap-2">
                        <Selo tom={NIVEL[v.nivel]}>{v.veredito}</Selo>
                        <span className="text-caption text-graphite">{v.resultado}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
              {lista.length === 0 ? <li className="px-3 py-6 text-small text-graphite">Nenhum veredito com esse filtro nesta semana.</li> : null}
            </ul>
            <article className="flex flex-col gap-4 rounded-panel bg-paper p-5 @3xl:self-start">
              <div className="flex flex-col gap-1">
                <p className="text-caption text-graphite">{sel.quando}</p>
                <h4 className="text-subheading text-ink">{sel.produto}</h4>
                <p className="text-caption text-graphite">{sel.perfil}</p>
              </div>
              <Selo tom={NIVEL[sel.nivel]}>{sel.veredito}</Selo>
              <blockquote className="font-display text-[1.25rem] leading-snug text-ink">{sel.disse}</blockquote>
              <dl className="flex flex-col gap-3 border-t border-rule pt-4 text-small">
                <div className="flex flex-col gap-1.5">
                  <dt className="text-caption text-graphite">Ela perguntou</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {sel.perguntas.map((q) => (
                      <span key={q} className="rounded-tag bg-surface px-2 py-0.5 text-caption">
                        {q}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-caption text-graphite">Como terminou</dt>
                  <dd>
                    <Selo tom={FIM[sel.fim]}>{sel.resultado}</Selo>
                  </dd>
                </div>
              </dl>
              <Botao tipo="secundario">Sinalizar para revisão</Botao>
            </article>
          </div>
        </div>
      </Marca>
    </>
  );
}

/* ---------- Catálogo: fichas e mapa ---------- */

const CONFIANCA: Record<Atributo["confianca"], TomSelo> = { alta: "neutro", média: "neutro", baixa: "atencao", lacuna: "atencao" };

function Catalogo({ estado, atualizar }: Props) {
  const pendentes = (f: (typeof FICHAS)[number]) =>
    f.atributos.filter((a) => (a.confianca === "baixa" || a.confianca === "lacuna") && !estado.aprovados.includes(`${f.id}:${a.nome}`)).length;
  const aRevisar = FICHAS.filter((f) => pendentes(f) > 0);
  const proxima = aRevisar.find((f) => f.id !== estado.fichaSel) ?? aRevisar[0];
  return (
    <>
      <Cabecalho
        titulo="Catálogo"
        sub="As fichas que a tone montou dos seus produtos e o mapa de dúvidas que elas respondem."
        acao={
          proxima ? (
            <Botao tipo="principal" onClick={() => atualizar({ catalogo: "fichas", fichaSel: proxima.id, destaque: undefined })}>
              Revisar próxima ficha
            </Botao>
          ) : null
        }
      />
      <Segmentado
        rotulo="Ver"
        opcoes={[
          ["fichas", `Fichas (${FICHAS.length})`],
          ["mapa", "Mapa de dúvidas"],
        ]}
        valor={estado.catalogo}
        escolher={(v) => atualizar({ catalogo: v, destaque: undefined })}
      />
      {estado.catalogo === "fichas" ? (
        <div className="grid gap-6 @3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <ul className="flex flex-col gap-1">
            {FICHAS.map((f) => {
              const n = pendentes(f);
              const ativo = f.id === estado.fichaSel;
              return (
                <li key={f.id}>
                  <button
                    type="button"
                    onClick={() => atualizar({ fichaSel: f.id, destaque: undefined })}
                    aria-pressed={ativo}
                    className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-thumb px-3 py-2.5 text-start transition-colors duration-150 ${
                      ativo ? "bg-paper shadow-raised" : "hover:bg-paper"
                    }`}
                  >
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate text-small text-ink">{f.produto}</span>
                      <span className="text-caption text-graphite">{f.sub}</span>
                    </span>
                    {n > 0 ? <Selo tom="atencao">Revisar {n}</Selo> : <Selo tom="bom">Aprovada</Selo>}
                  </button>
                </li>
              );
            })}
          </ul>
          <Marca id="ficha" estado={estado}>
            <Ficha estado={estado} atualizar={atualizar} />
          </Marca>
        </div>
      ) : (
        <Mapa />
      )}
    </>
  );
}

function Ficha({ estado, atualizar }: Props) {
  const f = FICHAS.find((x) => x.id === estado.fichaSel) ?? FICHAS[0];
  const chave = (a: Atributo) => `${f.id}:${a.nome}`;
  const abertos = f.atributos.filter((a) => (a.confianca === "baixa" || a.confianca === "lacuna") && !estado.aprovados.includes(chave(a)));
  return (
    <article className="flex flex-col gap-4 rounded-panel bg-paper p-5">
      <div className="flex flex-col gap-1">
        <h4 className="text-subheading text-ink">{f.produto}</h4>
        <p className="text-caption text-graphite">
          {f.atributos.length === 0
            ? "Ficha aprovada. Todos os atributos têm fonte."
            : abertos.length
              ? f.motivo
              : "Tudo confirmado. O veredito deste produto volta a ter confiança alta."}
        </p>
      </div>
      {f.atributos.length ? (
        <ul className="flex flex-col">
          {f.atributos.map((a) => {
            const precisa = a.confianca === "baixa" || a.confianca === "lacuna";
            const feito = estado.aprovados.includes(chave(a));
            return (
              <li key={a.nome} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-t border-rule py-3 first:border-0 first:pt-0">
                <span className="flex min-w-0 flex-col">
                  <span className="text-caption text-graphite">{a.nome}</span>
                  <span className="text-small text-ink">{a.valor}</span>
                  <span className="text-caption text-graphite">Fonte: {a.fonte}</span>
                </span>
                {precisa ? (
                  feito ? (
                    <Selo tom="bom">Confirmado</Selo>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Selo tom={CONFIANCA[a.confianca]}>{a.confianca === "lacuna" ? "sem fonte" : "confiança baixa"}</Selo>
                      <Botao
                        tipo="secundario"
                        onClick={() => atualizar((s) => ({ aprovados: [...s.aprovados, chave(a)] }))}
                      >
                        {a.confianca === "lacuna" ? "Preencher" : "Confirmar"}
                      </Botao>
                    </span>
                  )
                ) : (
                  <Selo>{a.confianca === "alta" ? "confiança alta" : "confiança média"}</Selo>
                )}
              </li>
            );
          })}
        </ul>
      ) : null}
      {f.atributos.length && abertos.length ? (
        <p className="border-t border-rule pt-3 text-caption text-graphite">
          Enquanto houver atributo aberto, a tone não usa esse dado no veredito e diz que a loja não informa.
        </p>
      ) : null}
    </article>
  );
}

function Mapa() {
  return (
    <Secao titulo="Bases" sub="Montado com buscas do Google, perguntas de varejistas, avaliações e Reclame Aqui, mais as perguntas da sua loja. Atualizado todo mês.">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] text-small">
          <thead>
            <tr>
              <th className={th}>Dúvida</th>
              <th className={`${th} w-36`}>Peso</th>
              <th className={th}>Responde com</th>
              <th className={th}>Vira</th>
            </tr>
          </thead>
          <tbody>
            {MAPA_DUVIDAS.map((d) => (
              <tr key={d.grupo} className="border-t border-rule">
                <td className={td}>
                  <span className="flex flex-col">
                    <span>{d.grupo}</span>
                    <span className="text-caption text-graphite">{d.fontes}</span>
                  </span>
                </td>
                <td className={td}>
                  <Barra valor={d.peso} />
                </td>
                <td className={td}>{d.liga}</td>
                <td className={`${td} pe-0`}>
                  <Selo tom={d.tipo === "Lacuna da loja" ? "atencao" : "neutro"}>{d.tipo}</Selo>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Secao>
  );
}

/* ---------- Aparência e regras ---------- */

const TEXTOS_BOTAO = ["Me ajuda a escolher", "Qual é o meu tom?", "Combina comigo?"];
const TEMAS = [
  ["Gravidez e amamentação", "Responde só com o rótulo e indica o médico. Não guarda a resposta."],
  ["Acne, rosácea, melasma", "Fala da indicação do rótulo, nunca de tratamento."],
  ["Promessas de resultado", "Nunca promete o que a marca não declara."],
  ["Outras marcas", "Usa só como referência de tom. Nunca recomenda."],
];

function Aparencia({ estado, atualizar }: Props) {
  const c = estado.config;
  const mudar = (m: Partial<Config>) => atualizar((s) => ({ config: { ...s.config, ...m }, publicado: false }));
  return (
    <>
      <Cabecalho
        titulo="Aparência e regras"
        sub="Como a tone aparece na sua loja e o que ela pode dizer."
        acao={
          estado.publicado ? (
            <span className="inline-flex min-h-10 items-center gap-2 text-small text-graphite">
              <CheckMark className="size-4" />
              Publicado na loja
            </span>
          ) : (
            <Botao tipo="principal" onClick={() => atualizar({ publicado: true })}>
              Publicar na loja
            </Botao>
          )
        }
      />
      <Marca id="aparencia" estado={estado}>
        <div className="grid gap-10 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
          <div className="flex flex-col gap-10">
            <Secao titulo="Aparência" sub={`Lido do tema da loja: cor ${LOJA.cores.marca}, texto sem serifa, cantos retos.`}>
              <Campo rotulo="Estilo">
                <Segmentado
                  rotulo="Estilo"
                  opcoes={[
                    ["loja", "Seguir a loja"],
                    ["tone", "Visual da tone"],
                  ]}
                  valor={c.estilo}
                  escolher={(v) => mudar({ estilo: v })}
                />
              </Campo>
              {c.estilo === "loja" ? (
                <>
                  <Campo rotulo="Cor da ação">
                    <div role="group" aria-label="Cor da ação" className="flex flex-wrap gap-2">
                      {(
                        [
                          ["marca", "Verde da loja", LOJA.cores.marca],
                          ["detalhe", "Dourado da loja", LOJA.cores.detalhe],
                        ] as const
                      ).map(([id, nome, cor]) => (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={c.corAcao === id}
                          onClick={() => mudar({ corAcao: id })}
                          className={`inline-flex min-h-9 items-center gap-2 rounded-full ps-1.5 pe-3.5 text-caption font-medium ${
                            c.corAcao === id ? "bg-ink text-on-ink" : "bg-surface text-ink shadow-raised"
                          }`}
                        >
                          <span className="size-6 rounded-full ring-1 ring-image-outline ring-inset" style={{ backgroundColor: cor }} />
                          {nome}
                        </button>
                      ))}
                    </div>
                  </Campo>
                  <Campo rotulo="Cantos">
                    <Segmentado
                      rotulo="Cantos"
                      opcoes={[
                        ["loja", "Retos, como a loja"],
                        ["arredondados", "Arredondados"],
                      ]}
                      valor={c.cantos}
                      escolher={(v) => mudar({ cantos: v })}
                    />
                  </Campo>
                </>
              ) : null}
            </Secao>

            <Secao titulo="Botão">
              <Campo rotulo="Texto">
                <Segmentado
                  rotulo="Texto do botão"
                  opcoes={TEXTOS_BOTAO.map((t) => [t, t] as [string, string])}
                  valor={c.botaoTexto}
                  escolher={(v) => mudar({ botaoTexto: v })}
                />
              </Campo>
              <Campo rotulo="Lado da tela">
                <Segmentado
                  rotulo="Lado da tela"
                  opcoes={[
                    ["esquerda", "Esquerda"],
                    ["direita", "Direita"],
                  ]}
                  valor={c.lado}
                  escolher={(v) => mudar({ lado: v })}
                />
              </Campo>
            </Secao>

            <Secao titulo="Comportamento">
              <Campo rotulo="Abordagem proativa" ajuda="Aparece sozinha quando ela vai e volta entre tons.">
                <Chave rotulo="Abordagem proativa" ligada={c.proativa} alternar={() => mudar({ proativa: !c.proativa })} />
              </Campo>
              <Campo rotulo="Veredito em">
                <div className="flex flex-wrap gap-1.5">
                  {CONFIG_INICIAL.subcategorias.map((sub) => {
                    const ativa = c.subcategorias.includes(sub);
                    return (
                      <button
                        key={sub}
                        type="button"
                        aria-pressed={ativa}
                        onClick={() =>
                          mudar({ subcategorias: ativa ? c.subcategorias.filter((x) => x !== sub) : [...c.subcategorias, sub] })
                        }
                        className={`inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 text-caption ${
                          ativa ? "bg-ink text-on-ink" : "bg-surface text-graphite shadow-raised"
                        }`}
                      >
                        {ativa ? <CheckMark className="size-3" /> : null}
                        {sub}
                      </button>
                    );
                  })}
                </div>
              </Campo>
            </Secao>

            <Secao titulo="Medição">
              <Campo
                rotulo="Grupo de controle"
                ajuda={`Com ${c.holdout}%, o resultado fica confiável em cerca de ${Math.round(90 / Math.sqrt(c.holdout / 15))} mil visitas.`}
              >
                <span className="flex items-center gap-3">
                  <input
                    type="range"
                    min={5}
                    max={30}
                    step={5}
                    value={c.holdout}
                    onChange={(e) => mudar({ holdout: Number(e.target.value) })}
                    aria-label="Grupo de controle"
                    className="w-40 accent-ink"
                  />
                  <span className="w-10 text-end text-small tabular-nums">{c.holdout}%</span>
                </span>
              </Campo>
            </Secao>

            <Secao titulo="Temas sensíveis" sub="Regras fixas da tone. Valem para toda loja.">
              <ul className="flex flex-col">
                {TEMAS.map(([tema, regra]) => (
                  <li key={tema} className="grid gap-1 border-t border-rule py-3 first:border-0 first:pt-0 @2xl:grid-cols-[12rem_1fr]">
                    <span className="text-small text-ink">{tema}</span>
                    <span className="text-small text-graphite">{regra}</span>
                  </li>
                ))}
              </ul>
            </Secao>
          </div>

          <div className="flex flex-col gap-3 @3xl:sticky @3xl:top-0 @3xl:self-start">
            <p className="text-caption text-graphite">Prévia na página do produto</p>
            <Previa config={c} />
            <p className="text-caption text-graphite">A assinatura “por tone” fica sempre visível.</p>
          </div>
        </div>
      </Marca>
    </>
  );
}

function Campo({ rotulo, ajuda, children }: { rotulo: string; ajuda?: string; children: ReactNode }) {
  return (
    <div className="grid gap-2 border-t border-rule pt-4 first:border-0 first:pt-0 @2xl:grid-cols-[10rem_minmax(0,1fr)] @2xl:items-center">
      <span className="flex flex-col">
        <span className="text-small text-ink">{rotulo}</span>
        {ajuda ? <span className="text-caption text-graphite">{ajuda}</span> : null}
      </span>
      <div>{children}</div>
    </div>
  );
}

function Chave({ rotulo, ligada, alternar }: { rotulo: string; ligada: boolean; alternar: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={ligada}
      aria-label={rotulo}
      onClick={alternar}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-150 ${ligada ? "bg-accent" : "bg-control"}`}
    >
      <span className={`absolute top-1 size-5 rounded-full bg-surface shadow-raised transition-[left] duration-150 ${ligada ? "left-6" : "left-1"}`} />
    </button>
  );
}

/** A slice of the store's product page drawn with the settings above. */
function Previa({ config }: { config: Config }) {
  return (
    <div
      style={{ ...temaDaLoja, ...temaTone(config) }}
      className="relative flex flex-col gap-3 overflow-hidden rounded-panel bg-(--loja-fundo) p-4 pb-16 text-(--loja-tinta) shadow-raised"
      aria-label="Prévia"
    >
      <p className="text-label font-semibold tracking-[0.35em] text-(--loja-marca)">{LOJA.nome}</p>
      <p className="text-small font-semibold">Base Segunda Pele</p>
      <div className={`${tw.moldura} rounded-(--tw-raio-cartao) p-px`}>
        <div className="flex flex-col gap-2 rounded-[calc(var(--tw-raio-cartao)-1px)] bg-surface p-3 text-ink">
          <div className="flex items-center justify-between">
            <span className="text-label font-semibold text-(--tw-acao-texto)">Combina com você?</span>
            <span className="text-label text-graphite">por tone</span>
          </div>
          <span className="inline-flex min-h-5 items-center gap-1 self-start rounded-tag bg-(--tw-acao) px-1.5 text-label font-medium text-(--tw-sobre-acao)">
            <CheckMark className="size-2.5" />
            Combina
          </span>
          <p className={`${tw.titulo} text-ui leading-snug`}>O 32Q é o seu tom nesta base.</p>
          <span className={`${tw.acao} inline-flex min-h-8 items-center self-start rounded-(--tw-raio-botao) px-3 text-label font-medium`}>
            Descobrir meu tom
          </span>
        </div>
      </div>
      <span
        className={`absolute bottom-3 inline-flex min-h-8 items-center gap-1.5 rounded-(--tw-raio-botao) bg-(--tw-escolha) px-3 text-label font-medium text-(--tw-sobre-escolha) ${
          config.lado === "direita" ? "right-3" : "left-3"
        }`}
      >
        {config.botaoTexto}
        <span className="font-normal opacity-70">por tone</span>
      </span>
    </div>
  );
}

/* ---------- Icons: one set, 1.5 stroke, currentColor ---------- */

function Svg({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {children}
    </svg>
  );
}
function IconeVisao({ className }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M3 16.5h14M5.5 13.5V9M10 13.5V5.5M14.5 13.5V8" />
    </Svg>
  );
}
function IconeDuvidas({ className }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M4 4.5h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H9l-3.5 2.5v-2.5H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z" />
      <path d="M8.4 7.6a1.7 1.7 0 1 1 2.4 1.6c-.5.2-.8.6-.8 1.1M10 11.6h0" />
    </Svg>
  );
}
function IconeVereditos({ className }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M3.5 5.5h7M3.5 10h7M3.5 14.5h7M13 5.5l1.2 1.2 2.3-2.4M13 14.5l1.2 1.2 2.3-2.4" />
    </Svg>
  );
}
function IconeCatalogo({ className }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M10 2.75 16.5 6v8L10 17.25 3.5 14V6L10 2.75Z" />
      <path d="M3.5 6 10 9.25 16.5 6M10 9.25v8" />
    </Svg>
  );
}
function IconeAparencia({ className }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M4 5.5h7M14.5 5.5H16M4 14.5h1.5M9 14.5h7" />
      <circle cx="12.75" cy="5.5" r="1.75" />
      <circle cx="7.25" cy="14.5" r="1.75" />
    </Svg>
  );
}
function IconeBaixar({ className }: { className?: string }) {
  return (
    <Svg className={className}>
      <path d="M10 3.5v9M6.5 9 10 12.5 13.5 9M4 16h12" />
    </Svg>
  );
}
