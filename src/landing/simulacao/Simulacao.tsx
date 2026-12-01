"use client";
// /lojas/simulacao: tone for stores inside an invented beauty store, with every
// feature of the MVP. On the left, the guided tour (each step sets the scene and
// says which requirement it shows); on the right, the store or the store's panel,
// in a computer or a phone frame. The person can also click freely in the store.
import { useEffect, useRef, useState } from "react";
import { ArrowIcon } from "@/landing/icons";
import { type Atualizar, type Estado, INICIAL, PASSOS } from "./estado";
import { Loja } from "./Loja";
import { Painel } from "./Painel";

export function Simulacao() {
  const [passo, setPasso] = useState(0);
  const [estado, setEstado] = useState<Estado>({ ...INICIAL, ...PASSOS[0].cena });
  const [aparelho, setAparelho] = useState<"computador" | "celular">("computador");
  const tela = useRef<HTMLDivElement>(null);

  const irPara = (i: number) => {
    const n = Math.max(0, Math.min(PASSOS.length - 1, i));
    setPasso(n);
    // The store's settings survive the jump, so a change in the panel shows up in the store.
    setEstado((s) => ({ ...INICIAL, ...PASSOS[n].cena, config: s.config }));
  };
  const atualizar: Atualizar = (mudanca) =>
    setEstado((s) => ({ ...s, ...(typeof mudanca === "function" ? mudanca(s) : mudanca) }));

  // Bring the part the tour points at into view inside the frame.
  useEffect(() => {
    const raiz = tela.current;
    if (!raiz) return;
    const alvo = estado.destaque ? raiz.querySelector(`[data-marca="${estado.destaque}"]`) : null;
    const rolagem = raiz.querySelector<HTMLElement>("[data-rolagem]");
    if (!rolagem) return;
    if (!alvo) {
      rolagem.scrollTo({ top: 0 });
      return;
    }
    const caixa = alvo.getBoundingClientRect();
    const area = rolagem.getBoundingClientRect();
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rolagem.scrollTo({ top: rolagem.scrollTop + caixa.top - area.top - 24, behavior: reduzir ? "auto" : "smooth" });
  }, [estado.destaque, estado.cena, estado.visao, estado.aba, estado.produtoId]);

  const atual = PASSOS[passo];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] lg:items-start">
      {/* The tour */}
      <aside className="flex flex-col gap-5 lg:sticky lg:top-6">
        <div className="flex flex-col gap-4 rounded-card bg-surface p-6 shadow-raised">
          <div className="flex items-center justify-between">
            <p className="text-caption font-medium text-accent-text tabular-nums">
              Passo {passo + 1} de {PASSOS.length}
            </p>
            <p className="text-caption text-graphite">{atual.rf}</p>
          </div>
          <h2 key={`t${passo}`} className="step-in display-sm text-ink">
            {atual.titulo}
          </h2>
          <p key={`p${passo}`} className="step-in text-body text-graphite">
            {atual.texto}
          </p>
          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => irPara(passo - 1)}
              disabled={passo === 0}
              className="press inline-flex min-h-11 items-center rounded-full bg-surface px-5 text-ui font-medium text-ink shadow-raised disabled:opacity-40"
            >
              Anterior
            </button>
            <button
              type="button"
              onClick={() => irPara(passo + 1)}
              disabled={passo === PASSOS.length - 1}
              className="press inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-accent px-5 text-ui font-medium text-on-accent shadow-glow hover:bg-accent-pressed disabled:opacity-40"
            >
              Próximo
              <ArrowIcon className="size-4" />
            </button>
          </div>
        </div>

        <nav aria-label="Passos da simulação" className="rounded-card bg-surface p-3 shadow-raised">
          <ol className="flex flex-col">
            {PASSOS.map((p, i) => (
              <li key={p.titulo}>
                <button
                  type="button"
                  onClick={() => irPara(i)}
                  aria-current={i === passo ? "step" : undefined}
                  className={`flex min-h-10 w-full items-center gap-3 rounded-panel px-3 text-start text-small ${
                    i === passo ? "bg-accent-soft text-accent-text" : "text-graphite hover:bg-paper hover:text-ink"
                  }`}
                >
                  <span className="w-5 shrink-0 text-caption tabular-nums">{i + 1}</span>
                  {p.titulo}
                  {p.cena.visao === "painel" ? <span className="ms-auto text-label">painel</span> : null}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </aside>

      {/* The screen */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Segmentado
            rotulo="O que ver"
            opcoes={[
              ["loja", "A loja (cliente)"],
              ["painel", "O painel (lojista)"],
            ]}
            valor={estado.visao}
            escolher={(v) => atualizar({ visao: v as Estado["visao"], destaque: undefined })}
          />
          <Segmentado
            rotulo="Aparelho"
            opcoes={[
              ["computador", "Computador"],
              ["celular", "Celular"],
            ]}
            valor={aparelho}
            escolher={(v) => setAparelho(v as typeof aparelho)}
          />
          <button
            type="button"
            onClick={() => irPara(passo)}
            className="ms-auto inline-flex min-h-10 items-center rounded-full px-3 text-caption text-graphite underline underline-offset-4 hover:text-ink"
          >
            Recomeçar este passo
          </button>
        </div>

        <div
          ref={tela}
          className={`mx-auto w-full overflow-hidden bg-surface shadow-raised ring-4 ring-ink/5 transition-[max-width] duration-300 ease-soft ${
            aparelho === "celular"
              ? "h-[min(800px,calc(100dvh-7rem))] min-h-[560px] max-w-[400px] rounded-[2.5rem] border-8 border-ink"
              : "h-[min(820px,calc(100dvh-7rem))] min-h-[560px] max-w-none rounded-card"
          }`}
        >
          {aparelho === "computador" ? (
            <div className="flex items-center gap-2 border-b border-rule bg-paper px-4 py-2.5">
              <span className="size-2.5 rounded-full bg-edge" />
              <span className="size-2.5 rounded-full bg-edge" />
              <span className="size-2.5 rounded-full bg-edge" />
              <span className="ms-3 flex-1 truncate rounded-full bg-surface px-3 py-1 text-caption text-graphite">
                {estado.visao === "loja" ? "lume.com.br" : "marcas.heytone.app/lume"}
              </span>
            </div>
          ) : null}
          <div className={aparelho === "computador" ? "h-[calc(100%-2.75rem)]" : "h-full"}>
            {estado.visao === "loja" ? <Loja estado={estado} atualizar={atualizar} /> : <Painel estado={estado} atualizar={atualizar} />}
          </div>
        </div>
        <p className="text-caption text-graphite">
          A Lume, as marcas citadas e os números são inventados. Os textos dos vereditos seguem o que a tone faria com o
          catálogo e as avaliações de uma loja real.
        </p>
      </div>
    </div>
  );
}

function Segmentado({
  rotulo,
  opcoes,
  valor,
  escolher,
}: {
  rotulo: string;
  opcoes: [string, string][];
  valor: string;
  escolher: (v: string) => void;
}) {
  return (
    <div role="group" aria-label={rotulo} className="inline-flex rounded-full bg-surface p-1 shadow-raised">
      {opcoes.map(([id, nome]) => (
        <button
          key={id}
          type="button"
          aria-pressed={valor === id}
          onClick={() => escolher(id)}
          className={`inline-flex min-h-9 items-center rounded-full px-4 text-caption font-medium transition-[background-color,color] duration-150 ${
            valor === id ? "bg-ink text-on-ink" : "text-graphite hover:text-ink"
          }`}
        >
          {nome}
        </button>
      ))}
    </div>
  );
}
