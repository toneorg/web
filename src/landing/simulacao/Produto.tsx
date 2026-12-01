"use client";
// The product page of the invented store, complete like a real one (gallery,
// price with Pix and installments, shade list, description, ingredients, reviews),
// with tone inside it: the proactive nudge on the shade list, the verdict that
// follows the chosen shade, ready questions, the open chat, alternatives, a guide
// and "Lembrar de mim".
import { type FormEvent, useState } from "react";
import { CheckMark } from "@/landing/icons";
import {
  CHAT_RESPOSTAS,
  CHAT_SUGESTOES,
  PAGINA_BASE,
  type Produto,
  TOM_INDICADO,
  TONS_BASE,
  VEREDITOS,
  produto as acharProduto,
  vereditoDoTom,
} from "./catalogo";
import type { Atualizar, Estado } from "./estado";
import { CabecalhoTone, Escolha, Estrelas, Marca, ProdutoDesenho, SeloVeredito, botaoLoja, tw } from "./partes";

type Props = { estado: Estado; atualizar: Atualizar };

export function PaginaProduto({ estado, atualizar }: Props) {
  const p = acharProduto(estado.produtoId);
  const [vista, setVista] = useState<"frente" | "textura" | "verso">("frente");
  const ehBase = p.categoria === "base";
  const adicionar = () =>
    atualizar((s) => ({ sacola: [...s.sacola, ehBase ? `${p.id}|${s.tom}` : p.id], cena: "sacola", destaque: undefined }));

  return (
    <div className="flex flex-col gap-8 p-5 pb-12">
      <p className="text-caption opacity-70">
        {PAGINA_BASE.migalhas.join(" › ")}
        {ehBase ? "" : ` › ${p.categoria === "perfume" ? "Perfumes" : "Skincare"}`} › {p.nome}
      </p>
      <div className="grid gap-8 @3xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        {/* Gallery */}
        <div className="flex flex-col gap-3 @3xl:sticky @3xl:top-0 @3xl:self-start">
          <div className="grid aspect-square place-items-center rounded-sm bg-(--loja-suave)">
            <ProdutoDesenho produto={p} vista={vista} className="h-60 w-auto" />
          </div>
          <div className="flex gap-2">
            {(["frente", "textura", "verso"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVista(v)}
                aria-label={`Foto: ${v}`}
                aria-pressed={vista === v}
                className={`grid size-16 place-items-center rounded-sm bg-(--loja-suave) ${vista === v ? "ring-2 ring-(--loja-marca)" : ""}`}
              >
                <ProdutoDesenho produto={p} vista={v} className="h-12 w-auto" />
              </button>
            ))}
          </div>
        </div>

        {/* Buy box, with tone inside */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <p className="text-label tracking-[0.2em] uppercase opacity-70">LUME · {p.linha}</p>
            <h3 className="text-[1.75rem] leading-tight font-semibold tracking-tight">{p.nome}</h3>
            <a href="#avaliacoes" className="flex items-center gap-2 text-caption">
              <Estrelas nota={Number(p.nota.replace(",", "."))} />
              {p.nota} · {p.avaliacoes} avaliações
            </a>
          </div>
          <div className="flex flex-col gap-0.5">
            <p className="text-[1.5rem] font-semibold tabular-nums">{p.preco}</p>
            {ehBase ? (
              <>
                <p className="text-small text-(--loja-marca)">{PAGINA_BASE.pix}</p>
                <p className="text-caption opacity-70">{PAGINA_BASE.parcelas}</p>
              </>
            ) : null}
          </div>
          {ehBase ? <Cartela estado={estado} atualizar={atualizar} /> : null}
          <button type="button" onClick={adicionar} className={botaoLoja}>
            Adicionar à sacola
          </button>
          <ul className="flex flex-col gap-1 text-caption opacity-80">
            <li>{PAGINA_BASE.frete}</li>
            {ehBase ? <li>{PAGINA_BASE.troca}</li> : null}
          </ul>
          <VereditoTone estado={estado} atualizar={atualizar} produto={p} />
        </div>
      </div>

      <ConteudoDaLoja produto={p} />
    </div>
  );
}

/* ---------- Shade list and the proactive nudge ---------- */

function Cartela({ estado, atualizar }: Props) {
  const escolher = (tom: string) =>
    atualizar((s) => {
      const trocas = s.trocasDeTom + 1;
      const semPerfil = !s.ancora;
      return { tom, trocasDeTom: trocas, empurrao: s.empurrao || (s.config.proativa && semPerfil && trocas >= 3), destaque: undefined };
    });
  return (
    <div className="flex flex-col gap-2">
      <p className="text-small">
        Tom: <span className="font-semibold">{estado.tom}</span>
        {estado.ancora && estado.tom === TOM_INDICADO ? <span className="text-(--tw-acao-texto)"> · o seu, pela tone</span> : null}
      </p>
      <ul className="flex flex-wrap gap-2.5" aria-label="Cartela de tons">
        {TONS_BASE.map((t) => (
          <li key={t.nome}>
            <button type="button" onClick={() => escolher(t.nome)} aria-pressed={estado.tom === t.nome} className="flex flex-col items-center gap-1">
              <span
                className={`block size-7 rounded-full ring-1 ring-image-outline ring-inset ${
                  estado.tom === t.nome ? "outline-[1.5px] outline-offset-2 outline-ink outline-solid" : ""
                }`}
                style={{ backgroundColor: t.cor }}
              />
              <span className="text-label tabular-nums opacity-70">{t.nome}</span>
            </button>
          </li>
        ))}
      </ul>
      {estado.empurrao && !estado.ancora ? (
        <Marca id="empurrao" estado={estado}>
          <div className="step-in mt-1 flex flex-col gap-3 rounded-(--tw-raio-cartao) bg-surface p-4 text-ink shadow-raised">
            <CabecalhoTone titulo="Em dúvida entre tons?" />
            <p className={`${tw.titulo} text-[1.25rem] leading-snug`}>
              Me diz a base que você usa hoje e eu digo qual é o seu tom aqui.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => atualizar({ folha: 0, destaque: undefined })}
                className="press inline-flex min-h-10 items-center rounded-(--tw-raio-botao) bg-(--tw-acao) px-4 text-caption font-medium text-(--tw-sobre-acao) shadow-(--tw-sombra-acao)"
              >
                Descobrir meu tom
              </button>
              <button
                type="button"
                onClick={() => atualizar({ empurrao: false, destaque: undefined })}
                className="inline-flex min-h-10 items-center rounded-(--tw-raio-botao) px-3 text-caption text-graphite hover:bg-sunken"
              >
                Agora não
              </button>
            </div>
          </div>
        </Marca>
      ) : null}
    </div>
  );
}

/* ---------- The verdict and everything around it ---------- */

function VereditoTone({ estado, atualizar, produto: p }: Props & { produto: Produto }) {
  const v = VEREDITOS[p.id];
  const ehBase = p.categoria === "base";
  const semPerfil = ehBase && !estado.ancora;
  const precisaAncora = p.id === "ambar-noir" && !estado.perfumeAncora;
  const precisaRotina = p.id === "serum-c" && !estado.rotina;
  const pronto = !semPerfil && !precisaAncora && !precisaRotina;
  const pergunta = v?.perguntas.find((q) => q.id === estado.pergunta);
  const doTom = p.id === "segunda-pele" ? vereditoDoTom(estado.tom) : null;

  if (!v && !ehBase) return null;

  return (
    <div className="flex flex-col gap-4 text-ink">
      <Marca id="veredito" estado={estado}>
        <div className={`${tw.moldura} rounded-(--tw-raio-cartao) p-px`}>
          <div className="flex flex-col gap-4 rounded-[calc(var(--tw-raio-cartao)-1px)] bg-surface p-5">
            <CabecalhoTone titulo="Combina com você?" />
            {semPerfil ? (
              <div className="flex flex-col gap-3">
                <p className={`${tw.pergunta} text-[1.375rem] leading-snug`}>Qual destes 12 tons é o seu?</p>
                <p className="text-small text-graphite">Três perguntas, sem cadastro. Eu traduzo a base que você já usa.</p>
                <button
                  type="button"
                  onClick={() => atualizar({ folha: 0, destaque: undefined })}
                  className="press inline-flex min-h-11 items-center self-start rounded-(--tw-raio-botao) bg-(--tw-acao) px-5 text-ui font-medium text-(--tw-sobre-acao) shadow-(--tw-sombra-acao)"
                >
                  Descobrir meu tom
                </button>
              </div>
            ) : precisaAncora ? (
              <PerguntaUnica
                selo="Ainda sem certeza"
                titulo="Perfume é pessoal demais para eu chutar. Me diz um que você ama?"
                opcoes={["Um floral fresco", "Uma baunilha bem doce", "Um amadeirado", "Não sei dizer"]}
                escolher={(o) => atualizar({ perfumeAncora: o })}
              />
            ) : precisaRotina ? (
              <PerguntaUnica
                selo="Falta uma coisa"
                titulo="Para este sérum, preciso saber: o que você já passa à noite?"
                opcoes={["Retinol à noite", "Ácidos à noite", "Só hidratante", "Nada"]}
                escolher={(o) => atualizar({ rotina: o })}
              />
            ) : v ? (
              <>
                {doTom && estado.tom !== TOM_INDICADO ? (
                  <>
                    <SeloVeredito veredito={doTom.veredito}>{doTom.veredito === "ressalva" ? "Quase" : "Não é o seu tom"}</SeloVeredito>
                    <p key={estado.tom} className={`step-in ${tw.titulo} text-[1.5rem] leading-snug`}>
                      {doTom.texto}
                    </p>
                    <button
                      type="button"
                      onClick={() => atualizar({ tom: TOM_INDICADO })}
                      className="press inline-flex min-h-10 items-center self-start rounded-(--tw-raio-botao) bg-surface px-4 text-caption font-medium shadow-raised"
                    >
                      Voltar para o {TOM_INDICADO}
                    </button>
                  </>
                ) : (
                  <>
                    <SeloVeredito veredito={p.id === "ambar-noir" ? "ressalva" : p.veredito}>
                      {p.id === "ambar-noir" ? "Combina, com ressalva" : p.selo}
                    </SeloVeredito>
                    <p className={`${tw.titulo} text-[1.5rem] leading-snug`}>{v.titulo}</p>
                    <Motivos motivos={v.motivos} />
                  </>
                )}
                <p className="border-t border-rule pt-3 text-caption text-graphite">{v.confianca}</p>
              </>
            ) : null}
          </div>
        </div>
      </Marca>

      {pronto && v?.perguntas.length ? (
        <Marca id="perguntas" estado={estado} className="flex flex-col gap-3">
          <p className="text-small font-medium">Dúvidas comuns sobre este produto</p>
          <div className="flex flex-wrap gap-2">
            {v.perguntas.map((q) => (
              <Escolha key={q.id} ativa={estado.pergunta === q.id} onClick={() => atualizar({ pergunta: estado.pergunta === q.id ? null : q.id })}>
                {q.texto}
              </Escolha>
            ))}
          </div>
          {pergunta ? (
            <div key={pergunta.id} className="step-in flex flex-col gap-2 rounded-(--tw-raio-cartao) bg-surface p-4 shadow-raised">
              <p className="text-small">{pergunta.resposta}</p>
              <p className={`text-caption ${pergunta.lacuna ? "text-(--tw-acao-texto)" : "text-graphite"}`}>
                {pergunta.lacuna ? "Foi para o relatório de dúvidas da loja" : `Fonte: ${pergunta.fonte}`}
              </p>
            </div>
          ) : null}
        </Marca>
      ) : null}

      {pronto && p.id === "segunda-pele" ? <Conversa estado={estado} atualizar={atualizar} /> : null}

      {pronto && p.id === "segunda-pele" && v ? (
        <Marca id="alternativas" estado={estado} className="flex flex-col gap-3">
          <p className="text-small font-medium">Se quiser outra coisa</p>
          <ul className="grid gap-2 @2xl:grid-cols-2">
            {v.alternativas.map((id) => {
              const alt = acharProduto(id);
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => atualizar({ produtoId: id, pergunta: null, tom: TOM_INDICADO, destaque: undefined })}
                    className="flex w-full items-center gap-3 rounded-(--tw-raio-cartao) bg-surface p-3 text-start shadow-raised hover:bg-paper"
                  >
                    <span className="grid size-14 shrink-0 place-items-center rounded-thumb bg-paper">
                      <ProdutoDesenho produto={alt} className="h-11 w-auto" />
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="text-caption font-medium">
                        {alt.nome} · {TOM_INDICADO}
                      </span>
                      <span className="text-caption text-graphite">{alt.resumo}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-3 rounded-(--tw-raio-cartao) bg-surface p-3 shadow-raised">
            <span className="grid size-14 shrink-0 place-items-center rounded-thumb bg-paper">
              <ProdutoDesenho produto={acharProduto("po-solto")} className="h-11 w-auto" />
            </span>
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="text-caption font-medium">Combina junto: Pó Solto Translúcido</span>
              <span className="text-caption text-graphite">Para pele oleosa, segura o brilho do meio-dia.</span>
            </span>
            <span className="text-caption tabular-nums">R$ 59,90</span>
          </div>
        </Marca>
      ) : null}

      {pronto && (p.id === "segunda-pele" || p.id === "ambar-noir") ? <Guia produto={p} /> : null}
      {pronto ? <LembrarDeMim estado={estado} atualizar={atualizar} /> : null}
    </div>
  );
}

function Motivos({ motivos }: { motivos: { a_favor: boolean; texto: string }[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {motivos.map((m) => (
        <li key={m.texto} className="flex items-start gap-2.5 text-small">
          {m.a_favor ? (
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-(--tw-acao) text-(--tw-sobre-acao)">
              <CheckMark className="size-3" />
            </span>
          ) : (
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sunken text-graphite">
              <span className="h-px w-2.5 bg-current" />
            </span>
          )}
          <span className={m.a_favor ? "" : "text-graphite"}>{m.texto}</span>
        </li>
      ))}
    </ul>
  );
}

function PerguntaUnica({ selo, titulo, opcoes, escolher }: { selo: string; titulo: string; opcoes: string[]; escolher: (o: string) => void }) {
  return (
    <div className="flex flex-col gap-3">
      <SeloVeredito veredito="incerto">{selo}</SeloVeredito>
      <p className={`${tw.pergunta} text-[1.375rem] leading-snug`}>{titulo}</p>
      <div className="flex flex-wrap gap-2">
        {opcoes.map((o) => (
          <Escolha key={o} ativa={false} onClick={() => escolher(o)}>
            {o}
          </Escolha>
        ))}
      </div>
      <p className="text-caption text-graphite">Eu só pergunto o que falta para este produto.</p>
    </div>
  );
}

/* ---------- Open chat (beyond the MVP) ---------- */

const NAO_SEI =
  "Nesta simulação eu só sei algumas respostas. Na versão real eu procuro na ficha, nas avaliações e nas regras da categoria, e digo quando a loja não informa.";

function Conversa({ estado, atualizar }: Props) {
  const [texto, setTexto] = useState("");
  const [digitando, setDigitando] = useState(false);
  const enviar = (pergunta: string) => {
    const limpa = pergunta.trim();
    if (!limpa || digitando) return;
    setTexto("");
    setDigitando(true);
    atualizar((s) => ({ chat: [...s.chat, { de: "ela", texto: limpa }] }));
    const resposta = CHAT_RESPOSTAS.find((r) => r.chave.test(limpa))?.resposta ?? NAO_SEI;
    window.setTimeout(() => {
      setDigitando(false);
      atualizar((s) => ({ chat: [...s.chat, { de: "tone", texto: resposta }] }));
    }, 900);
  };
  const aoEnviar = (e: FormEvent) => {
    e.preventDefault();
    enviar(texto);
  };
  return (
    <Marca id="chat" estado={estado}>
      <div className="flex flex-col gap-3 rounded-(--tw-raio-cartao) bg-surface p-4 shadow-raised">
        <div className="flex items-center justify-between">
          <p className="text-small font-medium">Pergunte do seu jeito</p>
          <span className="rounded-tag bg-sunken px-2 py-0.5 text-label text-graphite">v2</span>
        </div>
        {estado.chat.length ? (
          <ul className="flex flex-col gap-2" aria-live="polite">
            {estado.chat.map((m, i) => (
              <li
                key={`${i}-${m.texto}`}
                className={`step-in max-w-[85%] rounded-(--tw-raio-cartao) px-3.5 py-2.5 text-small ${
                  m.de === "ela" ? "self-end bg-(--tw-escolha) text-(--tw-sobre-escolha)" : "self-start bg-paper text-ink"
                }`}
              >
                {m.texto}
              </li>
            ))}
            {digitando ? (
              <li className="inline-flex gap-1 self-start rounded-(--tw-raio-cartao) bg-paper px-3.5 py-3">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="dot-pulse size-1.5 rounded-full bg-graphite" style={{ ["--i" as string]: i }} />
                ))}
              </li>
            ) : null}
          </ul>
        ) : null}
        <div className="flex flex-wrap gap-1.5">
          {CHAT_SUGESTOES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => enviar(s)}
              className="inline-flex min-h-8 items-center rounded-(--tw-raio-botao) bg-paper px-3 text-caption text-ink hover:bg-sunken"
            >
              {s}
            </button>
          ))}
        </div>
        <form onSubmit={aoEnviar} className="flex gap-2">
          <label className="sr-only" htmlFor="pergunta-livre">
            Sua pergunta
          </label>
          <input
            id="pergunta-livre"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Ex.: dá para usar com esponja?"
            className="min-h-11 flex-1 rounded-input border border-rule bg-surface px-4 text-body text-ink placeholder:text-graphite focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          />
          <button type="submit" className="press inline-flex min-h-11 items-center rounded-(--tw-raio-botao) bg-(--tw-escolha) px-4 text-caption font-medium text-(--tw-sobre-escolha)">
            Enviar
          </button>
        </form>
      </div>
    </Marca>
  );
}

function Guia({ produto: p }: { produto: Produto }) {
  const guia =
    p.id === "ambar-noir"
      ? {
          titulo: "Fixação e projeção não são a mesma coisa",
          passos: [
            "Fixação é quanto tempo o perfume dura na sua pele.",
            "Projeção é até onde os outros sentem.",
            "Um perfume pode durar o dia todo e ficar bem junto da pele.",
          ],
        }
      : {
          titulo: "Ficou entre dois tons? Pense na oxidação",
          passos: [
            "Pele oleosa tende a escurecer a base em até uma hora.",
            "Entre dois tons, fique com o mais claro.",
            "Teste no maxilar, na luz do dia, e espere 10 minutos.",
          ],
        };
  return (
    <details className="group rounded-(--tw-raio-cartao) bg-surface p-4 shadow-raised">
      <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-3 text-small font-medium">
        Guia rápido: {guia.titulo}
        <span className="text-graphite transition-transform duration-150 group-open:rotate-45">+</span>
      </summary>
      <ol className="mt-3 flex list-decimal flex-col gap-1.5 ps-5 text-small text-graphite">
        {guia.passos.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
    </details>
  );
}

function LembrarDeMim({ estado, atualizar }: Props) {
  return (
    <Marca id="lembrar" estado={estado}>
      <div className="flex flex-col gap-3 rounded-(--tw-raio-cartao) bg-surface p-4 shadow-raised">
        {estado.lembrar === "salvo" ? (
          <p className="flex items-center gap-2 text-small">
            <CheckMark className="size-4 text-(--tw-acao-texto)" />
            Pronto. Na próxima loja com a tone, é só entrar com o seu e-mail.
          </p>
        ) : (
          <>
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <p className="text-small font-medium">Lembrar de mim</p>
                <p className="text-caption text-graphite">
                  Guarda a sua base de referência e o seu tipo de pele para as próximas lojas com a tone. Opcional.
                </p>
              </div>
              {estado.lembrar === "fechado" ? (
                <button
                  type="button"
                  onClick={() => atualizar({ lembrar: "aberto" })}
                  className="press inline-flex min-h-10 shrink-0 items-center rounded-(--tw-raio-botao) bg-surface px-4 text-caption font-medium shadow-raised"
                >
                  Quero
                </button>
              ) : null}
            </div>
            {estado.lembrar === "aberto" ? (
              <div className="step-in flex flex-col gap-2 @2xl:flex-row">
                <span className="flex min-h-11 flex-1 items-center rounded-input border border-rule px-4 text-body text-graphite">
                  seu e-mail ou WhatsApp
                </span>
                <button
                  type="button"
                  onClick={() => atualizar({ lembrar: "salvo" })}
                  className="press inline-flex min-h-11 items-center justify-center rounded-(--tw-raio-botao) bg-(--tw-escolha) px-5 text-caption font-medium text-(--tw-sobre-escolha)"
                >
                  Enviar código
                </button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </Marca>
  );
}

/* ---------- The store's own content below the fold ---------- */

function ConteudoDaLoja({ produto: p }: { produto: Produto }) {
  const ehBase = p.categoria === "base";
  const total = PAGINA_BASE.distribuicao.reduce((s, [, n]) => s + n, 0);
  return (
    <div className="flex flex-col gap-8 border-t border-(--loja-suave) pt-8">
      <div className="grid gap-3 @3xl:grid-cols-3">
        {[
          ["Descrição", ehBase ? PAGINA_BASE.descricao : p.resumo],
          ["Modo de uso", ehBase ? PAGINA_BASE.modoDeUso : "Veja as instruções na embalagem."],
          ["Ingredientes", ehBase ? PAGINA_BASE.ingredientes : "Lista completa na embalagem."],
        ].map(([titulo, texto]) => (
          <details key={titulo} open={titulo === "Descrição"} className="rounded-sm bg-white/70 p-4">
            <summary className="cursor-pointer text-caption font-semibold tracking-[0.12em] uppercase">{titulo}</summary>
            <p className="mt-3 text-small opacity-85">{texto}</p>
          </details>
        ))}
      </div>
      <section id="avaliacoes" className="flex flex-col gap-5">
        <p className="text-ui font-semibold tracking-wide uppercase">Avaliações</p>
        <div className="grid gap-6 @3xl:grid-cols-[14rem_1fr]">
          <div className="flex flex-col gap-2">
            <p className="text-[2.25rem] leading-none font-semibold tabular-nums">{p.nota}</p>
            <Estrelas nota={Number(p.nota.replace(",", "."))} />
            <p className="text-caption opacity-70">{p.avaliacoes} avaliações</p>
            <ul className="mt-2 flex flex-col gap-1">
              {PAGINA_BASE.distribuicao.map(([estrelas, n]) => (
                <li key={estrelas} className="grid grid-cols-[1rem_1fr_2rem] items-center gap-2 text-caption">
                  <span>{estrelas}</span>
                  <span className="h-1.5 overflow-hidden rounded-full bg-(--loja-suave)">
                    <span className="block h-full bg-(--loja-detalhe)" style={{ width: `${(n / total) * 100}%` }} />
                  </span>
                  <span className="text-end opacity-70 tabular-nums">{n}%</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="flex flex-col divide-y divide-(--loja-suave)">
            {PAGINA_BASE.avaliacoes.map((a) => (
              <li key={a.nome} className="flex flex-col gap-1.5 py-3 first:pt-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Estrelas nota={a.nota} />
                  <span className="text-caption font-semibold">{a.nome}</span>
                  <span className="text-caption opacity-70">· {a.pele}</span>
                </div>
                <p className="text-small">{a.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
